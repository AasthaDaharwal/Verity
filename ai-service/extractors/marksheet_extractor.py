
import re
import pytesseract
from pytesseract import Output
from PIL import Image, ImageEnhance, ImageFilter

def preprocess_header(image):
    """
    Improve header image quality before OCR.
    """

    # Convert image to grayscale
    image = image.convert("L")

    # Increase contrast
    image = ImageEnhance.Contrast(image).enhance(2)

    # Improve sharpness
    image = ImageEnhance.Sharpness(image).enhance(2)

    # Apply a sharpening filter
    image = image.filter(ImageFilter.SHARPEN)

    # Enlarge image for better OCR recognition
    width, height = image.size
    image = image.resize(
        (width * 2, height * 2),
        Image.Resampling.LANCZOS
    )

    return image

FIELD_LABELS = {
    "seat_number": [
        "SEAT NO",
        "SEAT NUMBER",
        "ROLL NO",
        "ROLL NUMBER"
    ],
    "centre_number": [
        "CENTRE NO",
        "CENTER NO",
        "CENTRE NUMBER",
        "CENTER NUMBER"
    ],
    "exam_year": [
        "YEAR OF EXAM",
        "EXAMINATION YEAR",
        "YEAR"
    ],
    "student_name": [
        "CANDIDATE'S FULL NAME",
        "STUDENT NAME",
        "NAME OF STUDENT"
    ],
    "mother_name": [
    "CANDIDATE'S MOTHER'S NAME",
    "MOTHER'S NAME",
    "MOTHER NAME"
]
}


def normalize_text(value):
    value = value.upper()

    # Remove apostrophes instead of converting them to spaces
    value = value.replace("'", "")

    # Remove other special characters
    value = re.sub(r"[^A-Z0-9 ]", " ", value)

    return " ".join(value.split())


def get_ocr_words(image):
    """
    Detect individual words and their positions.
    """

    data = pytesseract.image_to_data(
        image,
        config="--psm 6",
        output_type=Output.DICT
    )

    words = []

    for i, raw_word in enumerate(data["text"]):
        word = raw_word.strip()

        try:
            confidence = float(data["conf"][i])
        except (ValueError, TypeError):
            continue

        if not word or confidence < 0:
            continue

        words.append({
            "text": word,
            "normalized": normalize_text(word),
            "x": data["left"][i],
            "y": data["top"][i],
            "width": data["width"][i],
            "height": data["height"][i],
            "confidence": confidence
        })

    return words


def find_label(words, labels):
    """
    Find labels using normalized OCR words.
    Allows small gaps between label words.
    """

    for label in labels:
        label_words = normalize_text(label).split()

        for index in range(len(words)):

            matched_words = []
            search_index = index

            for expected in label_words:

                found = False

                while search_index < len(words):
                    word = words[search_index]

                    if (
                        word["normalized"] == expected
                        and (
                            not matched_words
                            or abs(
                                word["y"] - matched_words[0]["y"]
                            ) <= 35
                        )
                    ):
                        matched_words.append(word)
                        search_index += 1
                        found = True
                        break

                    search_index += 1

                if not found:
                    break

            if len(matched_words) == len(label_words):
                return matched_words

    return None



def find_value_near_label(words, label_words, field):
    """
    Find a possible value near the detected label.
    """

    if not label_words:
        return None

    label_x = label_words[0]["x"]
    label_y = label_words[0]["y"]

    label_right = max(
        word["x"] + word["width"]
        for word in label_words
    )

    label_bottom = max(
        word["y"] + word["height"]
        for word in label_words
    )

    # Special handling for full student names
    if field == "student_name":

        candidates = [
            word for word in words
            if (
                label_bottom <= word["y"] <= label_bottom + 50
                and label_x - 220 <= word["x"] <= label_right + 220
                and re.fullmatch(
                    r"[A-Za-z][A-Za-z.'-]*",
                    word["text"]
                )
            )
        ]

        if not candidates:
            return None

        # Find the closest text row below the label
        first_y = min(word["y"] for word in candidates)

        name_words = [
    word for word in candidates
    if (
        abs(word["y"] - first_y) <= 20
        and len(word["text"]) >= 2
        and word["confidence"] >= 50
    )
]

        name_words.sort(key=lambda word: word["x"])

        return {
            "text": " ".join(word["text"] for word in name_words),
            "confidence": sum(
                word["confidence"] for word in name_words
            ) / len(name_words)
        }

    candidates = []

    for word in words:

        if word in label_words:
            continue

        same_line = (
            abs(word["y"] - label_y) <= 35
            and word["x"] >= label_right
        )

        next_line = (
            label_bottom <= word["y"] <= label_bottom + 65
            and abs(word["x"] - label_x) <= 250
        )

        if same_line or next_line:
            candidates.append(word)

    candidates.sort(
        key=lambda word: (
            abs(word["y"] - label_y) * 2
            + abs(word["x"] - label_right)
        )
    )

    for candidate in candidates:

        value = candidate["text"].strip()

        if field in ["seat_number", "centre_number"]:
            if re.fullmatch(r"[A-Za-z0-9]{4,12}", value):
                return candidate

        elif field == "exam_year":
            if re.fullmatch(r"(19|20)\d{2}", value):
                return candidate

        elif field == "mother_name":
            if re.fullmatch(r"[A-Za-z][A-Za-z .'-]{1,}", value):
                return candidate

    return None


def extract_marksheet_data(image):
    """
    Extract marksheet information using OCR positions.
    """

    words = get_ocr_words(image)

    result = {
        "document_type": "marksheet",
        "student_name": None,
        "mother_name": None,
        "seat_number": None,
        "centre_number": None,
        "exam_year": None,
        "field_confidence": {},
        "review_required": []
    }

    for field, labels in FIELD_LABELS.items():

        label_words = find_label(words, labels)

        value_word = find_value_near_label(
            words,
            label_words,
            field
        )

        if value_word:
            result[field] = value_word["text"]

            result["field_confidence"][field] = (
                value_word["confidence"] / 100
            )
        else:
            result["review_required"].append(field)

    if result["review_required"]:
        result["extraction_status"] = "needs_review"
    else:
        result["extraction_status"] = "extracted"

    return result


def debug_marksheet_ocr(image):
    words = get_ocr_words(image)

    print("\n========== OCR LABEL MATCHING ==========")

    for field, labels in FIELD_LABELS.items():
        matched = find_label(words, labels)

        print(f"\nField: {field}")
        print("Expected labels:", labels)

        print(
    "Normalized OCR candidates:",
    [
        (word["text"], word["normalized"])
        for word in words
        if word["y"] < 450
    ]
)

        if matched:
            print("MATCHED:", [word["text"] for word in matched])
        else:
            print("NO LABEL MATCH")

    print("\n========== IMPORTANT OCR WORDS ==========")

    for word in words:
        if word["y"] < 450:
            print(
                word["text"],
                "X:", word["x"],
                "Y:", word["y"]
            )


def debug_header_ocr(image):
    """
    Test OCR on the preprocessed header.
    """

    # Crop the upper section containing exam details
    header = image.crop((
        50,
        220,
        image.width - 50,
        400
    ))

    # Preprocess the cropped header
    processed_header = preprocess_header(header)

    # Save the processed image for inspection
    processed_header.save("header_preprocessed.png")

    print("\n========== HEADER OCR TEST ==========")

    for psm in [6, 11, 12]:

        text = pytesseract.image_to_string(
            processed_header,
            config=f"--psm {psm}"
        )

        print(f"\nPSM {psm} RESULT:")
        print(text)