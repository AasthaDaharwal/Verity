
from fastapi import FastAPI, UploadFile, File, HTTPException
from services.structured_extraction import extract_resume_data
from services.fraud_analysis import generate_fraud_analysis_report

from extractors.marksheet_extractor import (
    extract_marksheet_data,
    debug_marksheet_ocr,
    debug_header_ocr
)

from services.document_classifier import classify_document

from services.ocr_service import (
    extract_text_from_image,
    extract_text_from_pdf
)

app = FastAPI(
    title="Verity AI Service",
    description="AI-powered document processing and verification service",
    version="1.0.0"
)

@app.get("/health")
def health_check():
    return {
        "success": True,
        "message": "Verity AI Service is running!",
        "status": "healthy"
    }

@app.post("/api/extract-text")
async def extract_document_text(file: UploadFile = File(...)):

    allowed_types = [
    "application/pdf",
    "image/jpeg",
    "image/png"
]

    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, JPG and PNG files are allowed."
        )

    file_bytes = await file.read()

    if not file_bytes:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty."
        )

    if len(file_bytes) > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="File size must not exceed 10 MB."
        )

    try:
        if file.content_type == "application/pdf":
            pages = extract_text_from_pdf(file_bytes)

        else:
            text = extract_text_from_image(file_bytes)

            pages = [{
                "page": 1,
                "text": text
            }]

        return {
            "success": True,
            "filename": file.filename,
            "total_pages": len(pages),
            "extracted_pages": pages
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to process this document."
        )

@app.post("/api/extract-resume")
async def extract_resume(file: UploadFile = File(...)):

    allowed_types = [
        "application/pdf",
        "image/jpeg",
        "image/png"
    ]

    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, JPG and PNG files are allowed."
        )

    file_bytes = await file.read()

    if not file_bytes:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty."
        )

    if len(file_bytes) > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="File size must not exceed 10 MB."
        )

    try:
        if file.content_type == "application/pdf":
            pages = extract_text_from_pdf(file_bytes)
            text = "\n".join(page["text"] for page in pages)

        else:
            text = extract_text_from_image(file_bytes)

        structured_data = extract_resume_data(text)

        return {
            "success": True,
            "filename": file.filename,
            "extracted_data": structured_data
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to extract resume information."
        )

@app.post("/api/classify-document")
async def classify_uploaded_document(file: UploadFile = File(...)):

    allowed_types = [
        "application/pdf",
        "image/jpeg",
        "image/png"
    ]

    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, JPG and PNG files are allowed."
        )

    file_bytes = await file.read()

    if not file_bytes:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty."
        )

    if len(file_bytes) > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="File size must not exceed 10 MB."
        )

    try:
        if file.content_type == "application/pdf":
            pages = extract_text_from_pdf(file_bytes)

        else:
            text = extract_text_from_image(file_bytes)

            pages = [{
                "page": 1,
                "text": text
            }]

        full_text = "\n".join(
            page["text"] for page in pages
        )

        classification = classify_document(full_text)

        return {
            "success": True,
            "filename": file.filename,
            "total_pages": len(pages),
            "classification": classification
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to classify this document."
        )

@app.post("/api/extract-marksheet")
async def extract_marksheet(file: UploadFile = File(...)):

    allowed_types = ["image/jpeg", "image/png"]

    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Only JPG and PNG images are allowed."
        )

    file_bytes = await file.read()

    if not file_bytes:
        raise HTTPException(
            status_code=400,
            detail="Uploaded image is empty."
        )

    if len(file_bytes) > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="File size must not exceed 10 MB."
        )

    try:
        from PIL import Image
        from io import BytesIO

        image = Image.open(BytesIO(file_bytes))
        image.verify()

        image = Image.open(BytesIO(file_bytes))

        # Print OCR words and their positions
        debug_marksheet_ocr(image)

        # Test OCR on the preprocessed header
        debug_header_ocr(image)

        # Extract structured marksheet data
        result = extract_marksheet_data(image)

        return {
            "success": True,
            "filename": file.filename,
            "extracted_data": result
        }

    except Exception as error:
        print("Marksheet extraction error:", error)

        raise HTTPException(
            status_code=500,
            detail="Unable to extract marksheet information."
        )



@app.post("/api/analyze-fraud")
async def analyze_uploaded_document_fraud(file: UploadFile = File(...)):

    allowed_types = [
        "image/jpeg",
        "image/png"
    ]

    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Only JPG and PNG images are currently supported."
        )

    file_bytes = await file.read()

    if not file_bytes:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty."
        )

    if len(file_bytes) > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="File size must not exceed 10 MB."
        )

    try:
        report = generate_fraud_analysis_report(
            file_bytes,
            existing_hashes=[]
        )

        return {
    **report,
    "filename": file.filename
}

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to analyze document."
        )
