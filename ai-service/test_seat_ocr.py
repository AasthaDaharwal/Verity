
import pytesseract
from PIL import Image, ImageEnhance, ImageFilter
from pytesseract import Output

image = Image.open("marksheet.png")
width, height = image.size

# Detect the marksheet heading
ocr_data = pytesseract.image_to_data(
    image,
    config="--psm 6",
    output_type=Output.DICT
)

heading_y = None

for i, word in enumerate(ocr_data["text"]):
    word = word.strip().upper()

    if word == "STATEMENT":
        heading_y = ocr_data["top"][i]
        break

if heading_y is None:
    print("Heading not detected. Manual review required.")
else:
    print("Heading detected at Y:", heading_y)

    # Locate the information area relative to the heading
    top = max(0, heading_y - 15)
    bottom = min(height, heading_y + 100)

    cropped = image.crop((0, top, width, bottom))

    cropped = cropped.resize(
        (cropped.width * 3, cropped.height * 3)
    )

    cropped = cropped.convert("L")
    cropped = ImageEnhance.Contrast(cropped).enhance(2)
    cropped = cropped.filter(ImageFilter.SHARPEN)

    cropped.save("dynamic_header.png")

    for psm in [6, 11]:
        result = pytesseract.image_to_string(
            cropped,
            config=f"--psm {psm}"
        )

        print(f"\n--- PSM {psm} ---")
        print(result)
