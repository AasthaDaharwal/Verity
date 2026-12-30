
from PIL import Image
from io import BytesIO
import hashlib
import imagehash
from PIL import ImageFilter, ImageStat, ImageChops
import json
import sys
import pymupdf as fitz
import pytesseract


# 1. IMAGE DOCUMENT INTEGRITY ANALYSIS
# OCR TEXT EXTRACTION

def extract_text_with_ocr(file_bytes):
    """
    Extract text from an image using Tesseract OCR.
    """

    try:
        image = Image.open(BytesIO(file_bytes))

        # Convert image to RGB for consistent OCR processing
        image = image.convert("RGB")

        extracted_text = pytesseract.image_to_string(
            image,
            lang="eng"
        )

        return {
            "success": True,
            "ocr_used": True,
            "extracted_text": extracted_text.strip(),
            "text_length": len(extracted_text.strip())
        }

    except Exception as error:
        return {
            "success": False,
            "ocr_used": True,
            "error": str(error)
        }

def analyze_document_integrity(file_bytes):
    """
    Analyze basic image document integrity and metadata.
    """

    findings = []
    file_hash = hashlib.sha256(file_bytes).hexdigest()

    try:
        image = Image.open(BytesIO(file_bytes))

        image_format = image.format
        image_width, image_height = image.size
        image_mode = image.mode
        metadata = image.info

        if image_width < 500 or image_height < 500:
            findings.append({
                "type": "low_resolution",
                "severity": "medium",
                "message": "Document image has relatively low resolution."
            })

        if not metadata:
            findings.append({
                "type": "missing_metadata",
                "severity": "info",
                "message": "Image contains no embedded metadata."
            })

        return {
            "success": True,
            "file_hash": file_hash,
            "file_type": image_format,
            "dimensions": {
                "width": image_width,
                "height": image_height
            },
            "color_mode": image_mode,
            "metadata_present": bool(metadata),
            "findings": findings
        }

    except Exception:
        return {
            "success": False,
            "file_hash": file_hash,
            "error": "Unable to analyze document image."
        }


# 2. EXACT DUPLICATE DETECTION

def detect_exact_duplicate(file_bytes, existing_hashes=None):
    """
    Detect whether an uploaded document is an exact duplicate.
    """

    existing_hashes = existing_hashes or []

    file_hash = hashlib.sha256(file_bytes).hexdigest()
    is_duplicate = file_hash in existing_hashes

    return {
        "is_duplicate": is_duplicate,
        "file_hash": file_hash,
        "message": (
            "Exact duplicate document detected."
            if is_duplicate
            else "No exact duplicate found."
        )
    }


# 3. PERCEPTUAL HASH

def calculate_perceptual_hash(file_bytes):
    """
    Generate a perceptual hash for an image.
    """

    try:
        image = Image.open(BytesIO(file_bytes))
        perceptual_hash = imagehash.phash(image)

        return {
            "success": True,
            "perceptual_hash": str(perceptual_hash)
        }

    except Exception:
        return {
            "success": False,
            "error": "Unable to calculate perceptual hash."
        }


def compare_perceptual_hashes(hash1, hash2):
    """
    Compare two perceptual hashes.
    """

    try:
        first_hash = imagehash.hex_to_hash(hash1)
        second_hash = imagehash.hex_to_hash(hash2)

        distance = first_hash - second_hash

        total_bits = len(first_hash.hash.flatten())
        similarity = ((total_bits - distance) / total_bits) * 100

        return {
            "success": True,
            "distance": distance,
            "similarity": round(similarity, 2),
            "visually_similar": similarity >= 90
        }

    except Exception:
        return {
            "success": False,
            "error": "Unable to compare perceptual hashes."
        }


# 4. IMAGE NOISE ANALYSIS

def analyze_image_noise(file_bytes):
    """
    Estimate noise levels across image regions.
    This is an investigation signal, not proof of editing.
    """

    try:
        image = Image.open(BytesIO(file_bytes)).convert("L")

        smoothed = image.filter(ImageFilter.MedianFilter(size=3))
        noise_image = ImageChops.difference(image, smoothed)

        width, height = noise_image.size
        region_width = max(1, width // 4)
        region_height = max(1, height // 4)

        region_noise = []

        for row in range(4):
            for col in range(4):

                left = col * region_width
                upper = row * region_height

                right = width if col == 3 else min(
                    width, left + region_width
                )
                lower = height if row == 3 else min(
                    height, upper + region_height
                )

                region = noise_image.crop(
                    (left, upper, right, lower)
                )

                noise_level = ImageStat.Stat(region).mean[0]
                region_noise.append(round(noise_level, 2))

        return {
            "success": True,
            "regional_noise_levels": region_noise,
            "average_noise": round(
                sum(region_noise) / len(region_noise), 2
            )
        }

    except Exception:
        return {
            "success": False,
            "error": "Unable to analyze image noise."
        }


# 5. PDF DOCUMENT ANALYSIS


def analyze_pdf_document(file_bytes):
    """
    Extract PDF metadata and text.
    Run OCR on scanned pages.
    Render PDF pages and analyze their image properties.
    """

    findings = []

    try:
        with fitz.open(
            stream=file_bytes,
            filetype="pdf"
        ) as pdf:

            if pdf.is_encrypted:
                return {
                    "success": False,
                    "error": "Password-protected PDF cannot be analyzed."
                }

            page_count = len(pdf)

            if page_count == 0:
                return {
                    "success": False,
                    "error": "PDF contains no pages."
                }

            metadata = pdf.metadata or {}

            page_results = []
            total_text_length = 0
            total_pages_analyzed = min(page_count, 20)

            for page_number, page in enumerate(pdf):

                # Extract selectable text from PDF
                extracted_text = page.get_text("text").strip()

                requires_ocr = len(extracted_text) < 30

                page_result = {
                    "page_number": page_number + 1,
                    "native_text": extracted_text,
                    "text": extracted_text,
                    "text_length": len(extracted_text),
                    "requires_ocr": requires_ocr,
                    "ocr_used": False,
                    "ocr_text": None,
                    "text_source": "native" if extracted_text else "none"
                }

                # Render and analyze up to 20 pages
                if page_number < total_pages_analyzed:

                    pixmap = page.get_pixmap(
                        matrix=fitz.Matrix(2, 2),
                        alpha=False
                    )

                    page_image_bytes = pixmap.tobytes("png")

                    # Run OCR only when selectable text is insufficient
                    if requires_ocr:

                        ocr_analysis = extract_text_with_ocr(
                            page_image_bytes
                        )

                        page_result["ocr_analysis"] = ocr_analysis

                        if ocr_analysis["success"]:

                            ocr_text = ocr_analysis["extracted_text"]

                            page_result["ocr_used"] = True
                            page_result["ocr_text"] = ocr_text

                            # Use OCR text if it provides more text
                            if len(ocr_text) > len(extracted_text):

                                page_result["text"] = ocr_text
                                page_result["text_length"] = len(ocr_text)
                                page_result["text_source"] = "ocr"

                    # Image analysis
                    page_perceptual = calculate_perceptual_hash(
                        page_image_bytes
                    )

                    page_noise = analyze_image_noise(
                        page_image_bytes
                    )

                    page_result.update({
                        "page_perceptual": page_perceptual,
                        "page_noise": page_noise
                    })

                total_text_length += page_result["text_length"]

                page_results.append(page_result)

            if total_text_length == 0:
                findings.append({
                    "type": "no_extractable_text",
                    "severity": "info",
                    "message": (
                        "No text could be extracted from the PDF. "
                        "Manual review may be required."
                    )
                })

            if page_count > 20:
                findings.append({
                    "type": "page_analysis_limit",
                    "severity": "info",
                    "message": (
                        "Only the first 20 pages received image analysis "
                        "and OCR processing."
                    )
                })

            return {
                "success": True,
                "file_type": "PDF",
                "page_count": page_count,
                "pages_analyzed": total_pages_analyzed,
                "metadata": metadata,
                "total_text_length": total_text_length,
                "pages": page_results,
                "findings": findings
            }

    except Exception as error:
        return {
            "success": False,
            "error": str(error)
        }



# 6. COMBINED FRAUD ANALYSIS REPORT

def generate_fraud_analysis_report(file_bytes, existing_hashes=None):
    """
    Generate a fraud analysis report for images and PDFs.
    """

    existing_hashes = existing_hashes or []

    # PDF ANALYSIS

    if file_bytes.startswith(b"%PDF"):

        pdf_analysis = analyze_pdf_document(file_bytes)

        duplicate = detect_exact_duplicate(
            file_bytes,
            existing_hashes
        )

        findings = list(pdf_analysis.get("findings", []))

        if duplicate["is_duplicate"]:
            findings.append({
                "type": "exact_duplicate",
                "severity": "high",
                "message": "An identical document already exists."
            })

        all_page_noise = [
            page["page_noise"]
            for page in pdf_analysis.get("pages", [])
            if page.get("page_noise", {}).get("success")
        ]

        all_page_hashes = [
            page["page_perceptual"]
            for page in pdf_analysis.get("pages", [])
            if page.get("page_perceptual", {}).get("success")
        ]

        if any(
            noise["average_noise"] > 15
            for noise in all_page_noise
        ):
            findings.append({
                "type": "unusual_image_noise",
                "severity": "medium",
                "message": (
                    "One or more PDF pages have relatively high "
                    "image noise and may require review."
                )
            })

        return {
            "success": pdf_analysis["success"],
            "file_type": "PDF",
            "integrity_analysis": pdf_analysis,
            "duplicate_analysis": duplicate,
            "perceptual_analysis": {
    "success": bool(all_page_hashes),
    "page_hashes": all_page_hashes,
    "perceptual_hash": (
        all_page_hashes[0]["perceptual_hash"]
        if all_page_hashes else None
    )
},
"noise_analysis": {
    "success": bool(all_page_noise),
    "page_noise": all_page_noise,
    "average_noise": (
        round(
            sum(item["average_noise"] for item in all_page_noise)
            / len(all_page_noise),
            2
        )
        if all_page_noise else None
    )
},
            "findings": findings,
            "review_required": bool(findings)
        }

    # IMAGE ANALYSIS

    integrity = analyze_document_integrity(file_bytes)

    # Extract text using OCR
    ocr_analysis = extract_text_with_ocr(file_bytes)

    # Store OCR results inside integrity analysis
    integrity["ocr_analysis"] = ocr_analysis

    duplicate = detect_exact_duplicate(
        file_bytes,
        existing_hashes
    )

    perceptual = calculate_perceptual_hash(file_bytes)

    noise = analyze_image_noise(file_bytes)

    findings = list(integrity.get("findings", []))

    if duplicate["is_duplicate"]:
        findings.append({
            "type": "exact_duplicate",
            "severity": "high",
            "message": "An identical document already exists."
        })

    if noise["success"] and noise["average_noise"] > 15:
        findings.append({
            "type": "unusual_image_noise",
            "severity": "medium",
            "message": (
                "Image noise is relatively high "
                "and may require review."
            )
        })

    return {
        "success": integrity["success"],
        "file_type": "IMAGE",
        "integrity_analysis": integrity,
        "duplicate_analysis": duplicate,
        "perceptual_analysis": perceptual,
        "noise_analysis": noise,
        "findings": findings,
        "review_required": bool(findings)
    }


# 7. NODE.JS COMMUNICATION

if __name__ == "__main__":

    try:
        file_bytes = sys.stdin.buffer.read()

        if not file_bytes:
            raise ValueError("No document data received.")

        report = generate_fraud_analysis_report(file_bytes)

        print(json.dumps(report))

    except Exception as error:

        print(json.dumps({
            "success": False,
            "error": str(error)
        }))
