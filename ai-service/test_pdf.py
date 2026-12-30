import pymupdf as fitz
from services.fraud_analysis import generate_fraud_analysis_report

doc = fitz.open()
page = doc.new_page()
page.insert_text((50, 50), "VERITY PDF ANALYSIS TEST")

pdf_bytes = doc.tobytes()
doc.close()

report = generate_fraud_analysis_report(pdf_bytes)

print("Success:", report["success"])
print("File Type:", report["file_type"])

pdf = report["integrity_analysis"]

print("Page Count:", pdf["page_count"])
print("Extracted Text:", pdf["pages"][0]["text"])

print("Perceptual Analysis:", report["perceptual_analysis"])
print("Noise Analysis:", report["noise_analysis"])