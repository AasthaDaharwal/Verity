import re

DOCUMENT_KEYWORDS = {
    "resume": [
        "professional summary",
        "work experience",
        "technical skills",
        "career objective",
        "projects",
        "education",
        "skills"
    ],

    "marksheet": [
    "statement of marks",
    "marksheet",
    "mark sheet",
    "marks obtained",
    "maximum marks",
    "semester examination",
    "grade point",
    "cgpa",
    "sgpa",
    "result",
    "secondary school certificate examination",
    "higher secondary certificate",
    "maharashtra state board",
    "divisional board",
    "candidate's full name",
    "seat no",
    "year of exam",
    "board of education"
],

    "degree_certificate": [
        "degree certificate",
        "this is to certify",
        "degree awarded",
        "successfully completed",
        "bachelor of technology",
        "bachelor of engineering",
        "university"
    ],

    "experience_letter": [
        "experience letter",
        "employment certificate",
        "date of joining",
        "last working day",
        "worked with us",
        "designation",
        "employment period"
    ],

    "invoice": [
        "invoice number",
        "invoice no",
        "bill to",
        "ship to",
        "subtotal",
        "total amount",
        "tax",
        "quantity",
        "unit price"
    ]
}

def classify_document(text):

    if not text or not text.strip():
        return {
            "document_type": "unknown",
            "confidence": 0,
            "status": "needs_review",
            "matched_keywords": []
        }

    normalized_text = re.sub(
        r"\s+",
        " ",
        text.lower()
    )

    scores = {}
    matched = {}

    for document_type, keywords in DOCUMENT_KEYWORDS.items():

        matches = [
            keyword
            for keyword in keywords
            if keyword in normalized_text
        ]

        scores[document_type] = len(matches) / len(keywords)
        matched[document_type] = matches

    best_type = max(scores, key=scores.get)
    best_score = scores[best_type]

    sorted_scores = sorted(
        scores.values(),
        reverse=True
    )

    second_score = sorted_scores[1]

    # Avoid uncertain classifications
    if best_score < 0.20 or best_score - second_score < 0.10:
        return {
            "document_type": "unknown",
            "confidence": round(best_score, 2),
            "status": "needs_review",
            "matched_keywords": matched[best_type]
        }

    return {
        "document_type": best_type,
        "confidence": round(best_score, 2),
        "status": "classified",
        "matched_keywords": matched[best_type]
    }