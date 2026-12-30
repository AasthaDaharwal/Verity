
from services.fraud_analysis import analyze_document_integrity

# Load a sample marksheet image
with open("marksheet.png", "rb") as file:
    file_bytes = file.read()

# Analyze the document
result = analyze_document_integrity(file_bytes)

print("\n========== DOCUMENT INTEGRITY ANALYSIS ==========")

print("Success:", result["success"])
print("SHA-256:", result["file_hash"])
print("File Type:", result.get("file_type"))
print("Dimensions:", result.get("dimensions"))
print("Metadata Present:", result.get("metadata_present"))

print("\nFindings:")

for finding in result.get("findings", []):
    print(finding)




from services.fraud_analysis import detect_exact_duplicate
import hashlib

# Test exact duplicate detection
existing_hash = hashlib.sha256(file_bytes).hexdigest()

duplicate_result = detect_exact_duplicate(
    file_bytes,
    [existing_hash]
)

print("\n========== DUPLICATE DETECTION ==========")
print("Duplicate:", duplicate_result["is_duplicate"])
print("Message:", duplicate_result["message"])



from services.fraud_analysis import calculate_perceptual_hash

# Test perceptual hashing
phash_result = calculate_perceptual_hash(file_bytes)

print("\n========== PERCEPTUAL HASH ANALYSIS ==========")
print("Success:", phash_result["success"])
print("Perceptual Hash:", phash_result.get("perceptual_hash"))



from services.fraud_analysis import compare_perceptual_hashes

# Compare the image with its own perceptual hash
comparison_result = compare_perceptual_hashes(
    phash_result["perceptual_hash"],
    phash_result["perceptual_hash"]
)

print("\n========== IMAGE SIMILARITY TEST ==========")
print("Success:", comparison_result["success"])
print("Distance:", comparison_result.get("distance"))
print("Similarity:", comparison_result.get("similarity"), "%")
print("Visually Similar:", comparison_result.get("visually_similar"))




from PIL import Image
from io import BytesIO
from services.fraud_analysis import calculate_perceptual_hash, compare_perceptual_hashes

# Create a resized version of the original image
original_image = Image.open(BytesIO(file_bytes))
resized_image = original_image.resize((700, 990))

# Save resized image into memory
buffer = BytesIO()
resized_image.save(buffer, format="JPEG", quality=75)
modified_bytes = buffer.getvalue()

# Generate perceptual hash
modified_result = calculate_perceptual_hash(modified_bytes)

# Compare original and resized image
similarity_result = compare_perceptual_hashes(
    phash_result["perceptual_hash"],
    modified_result["perceptual_hash"]
)

print("\n========== MODIFIED IMAGE TEST ==========")
print("Original Hash:", phash_result["perceptual_hash"])
print("Modified Hash:", modified_result.get("perceptual_hash"))
print("Similarity:", similarity_result.get("similarity"), "%")
print("Visually Similar:", similarity_result.get("visually_similar"))


from services.fraud_analysis import analyze_image_noise

noise_result = analyze_image_noise(file_bytes)

print("\n========== IMAGE NOISE ANALYSIS ==========")
print("Success:", noise_result["success"])
print("Average Noise:", noise_result.get("average_noise"))
print("Regional Noise Levels:", noise_result.get("regional_noise_levels"))




from services.fraud_analysis import generate_fraud_analysis_report

# Generate combined report
report = generate_fraud_analysis_report(
    file_bytes,
    existing_hashes=[]
)

print("\n========== VERITY FRAUD ANALYSIS REPORT ==========")
print("Success:", report["success"])
print("Exact Duplicate:", report["duplicate_analysis"]["is_duplicate"])
print("Perceptual Hash:", report["perceptual_analysis"].get("perceptual_hash"))
print("Average Noise:", report["noise_analysis"].get("average_noise"))
print("Review Required:", report["review_required"])

print("\nFindings:")
for finding in report["findings"]:
    print(finding)
