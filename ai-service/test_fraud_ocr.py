from PIL import Image, ImageDraw
from io import BytesIO
from services.fraud_analysis import generate_fraud_analysis_report

# Create test document image
image = Image.new("RGB", (1000, 400), "white")
draw = ImageDraw.Draw(image)

draw.text((50, 100), "VERITY DOCUMENT VERIFICATION", fill="black")
draw.text((50, 180), "Applicant Name: Test User", fill="black")
draw.text((50, 260), "Document ID: VER123456", fill="black")

# Convert image to bytes
image_bytes = BytesIO()
image.save(image_bytes, format="PNG")

# Generate complete report
report = generate_fraud_analysis_report(image_bytes.getvalue())

print("Analysis Success:", report["success"])
print("\nOCR RESULTS:")
print(report["integrity_analysis"]["ocr_analysis"])