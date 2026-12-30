
from PIL import Image, ImageDraw, ImageFont
from io import BytesIO
import pymupdf as fitz

from services.fraud_analysis import generate_fraud_analysis_report

# 1. Create a document image
image = Image.new("RGB", (1200, 600), "white")
draw = ImageDraw.Draw(image)

draw.text((80, 100), "VERITY DOCUMENT VERIFICATION", fill="black")
draw.text((80, 220), "Applicant Name: Test User", fill="black")
draw.text((80, 340), "Document ID: VERT23466", fill="black")
draw.text((80, 460), "Document Status: Verified", fill="black")

# 2. Convert image into PNG bytes
image_buffer = BytesIO()
image.save(image_buffer, format="PNG")
image_bytes = image_buffer.getvalue()

# 3. Create a scanned PDF containing only the image
pdf = fitz.open()

page = pdf.new_page(width=600, height=300)

page.insert_image(
    page.rect,
    stream=image_bytes
)

pdf_bytes = pdf.tobytes()
pdf.close()

# 4. Run complete fraud analysis
report = generate_fraud_analysis_report(pdf_bytes)

print("Analysis Success:", report["success"])

if report["success"]:

    pdf_analysis = report["integrity_analysis"]

    print("\nPDF OCR RESULTS:")

    first_page = pdf_analysis["pages"][0]

    print("Native Text:", repr(first_page["native_text"]))
    print("OCR Used:", first_page["ocr_used"])
    print("Text Source:", first_page["text_source"])

    print("\nExtracted OCR Text:")
    print(first_page["ocr_text"])

else:
    print("Error:", report.get("error"))