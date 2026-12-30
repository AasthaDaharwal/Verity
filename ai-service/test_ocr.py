from PIL import Image, ImageDraw
from io import BytesIO
import pytesseract

# Create a test document image
image = Image.new("RGB", (1000, 400), "white")
draw = ImageDraw.Draw(image)

draw.text(
    (50, 100),
    "VERITY DOCUMENT VERIFICATION TEST",
    fill="black"
)

draw.text(
    (50, 180),
    "Applicant Name: Test User",
    fill="black"
)

draw.text(
    (50, 260),
    "Document ID: VER123456",
    fill="black"
)

# Convert image into bytes
image_bytes = BytesIO()
image.save(image_bytes, format="PNG")

# Extract text using OCR
image_bytes.seek(0)
extracted_text = pytesseract.image_to_string(
    Image.open(image_bytes),
    lang="eng"
)

print("OCR EXTRACTED TEXT:")
print("-------------------")
print(extracted_text)