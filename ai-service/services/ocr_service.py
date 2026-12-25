import fitz
import pytesseract
from PIL import Image
from io import BytesIO


def extract_text_from_image(file_bytes):
    image = Image.open(BytesIO(file_bytes))
    text = pytesseract.image_to_string(image, lang="eng")
    return text.strip()


def extract_text_from_pdf(file_bytes):
    pdf_document = fitz.open(stream=file_bytes, filetype="pdf")

    extracted_pages = []

    for page_number, page in enumerate(pdf_document, start=1):
        text = page.get_text().strip()

        # If the PDF page has no selectable text, use OCR
        if not text:
            pix = page.get_pixmap(dpi=300)
            image = Image.open(BytesIO(pix.tobytes("png")))
            text = pytesseract.image_to_string(image, lang="eng").strip()

        extracted_pages.append({
            "page": page_number,
            "text": text
        })

    pdf_document.close()
    return extracted_pages