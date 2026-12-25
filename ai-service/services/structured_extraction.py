import re


def extract_basic_information(text):

    information = {
        "applicant_name": None,
        "email": None,
        "phone": None
    }

    # Extract email
    email_match = re.search(
        r'[\w.+-]+@[\w-]+\.[\w.-]+',
        text
    )

    if email_match:
        information["email"] = email_match.group(0)

    # Extract phone number
    phone_match = re.search(
        r'(?<!\d)(?:\+?\d{1,3}[-.\s]?)?\d{10}(?!\d)',
        text
    )

    if phone_match:
        information["phone"] = phone_match.group(0)

    # Extract name (initial simple approach)
    lines = [line.strip() for line in text.splitlines() if line.strip()]

    if lines:
        first_line = lines[0]

        if not any(char.isdigit() for char in first_line):
            if len(first_line.split()) <= 4:
                information["applicant_name"] = first_line

    return information



TECHNICAL_SKILLS = [
    "Python",
    "Java",
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "HTML",
    "CSS",
    "FastAPI",
    "Django",
    "Flask",
    "Pandas",
    "NumPy",
    "TensorFlow",
    "PyTorch",
    "Git",
    "Docker",
    "REST APIs",
    "Machine Learning",
    "OpenCV",
    "Streamlit"
]


def extract_skills(text):

    found_skills = []

    text_lower = text.lower()

    for skill in TECHNICAL_SKILLS:
        if skill.lower() in text_lower:
            found_skills.append(skill)

    return found_skills

def extract_resume_data(text):

    basic_info = extract_basic_information(text)
    skills = extract_skills(text)

    return {
        "document_type": "resume",
        "applicant_name": basic_info["applicant_name"],
        "email": basic_info["email"],
        "phone": basic_info["phone"],
        "skills": skills
    }