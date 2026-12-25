from services.document_classifier import classify_document


test_documents = {
    "Resume": """
        PROFESSIONAL SUMMARY
        WORK EXPERIENCE
        TECHNICAL SKILLS
        PROJECTS
        EDUCATION
        CAREER OBJECTIVE
    """,

    "Degree Certificate": """
        DEGREE CERTIFICATE
        THIS IS TO CERTIFY
        Bachelor of Technology
        Degree Awarded
        Successfully Completed
        University
    """,

    "Experience Letter": """
        EXPERIENCE LETTER
        EMPLOYMENT CERTIFICATE
        Date of Joining
        Last Working Day
        Designation
        Employment Period
        Worked With Us
    """,

    "Invoice": """
        INVOICE NUMBER: INV-1001
        BILL TO: ABC Company
        SHIP TO: Nagpur
        QUANTITY: 5
        UNIT PRICE: 1000
        SUBTOTAL: 5000
        TAX: 900
        TOTAL AMOUNT: 5900
    """
}


for document_name, text in test_documents.items():
    print(f"\nTesting: {document_name}")
    result = classify_document(text)
    print(result)