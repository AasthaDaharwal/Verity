from extractors.marksheet_extractor import extract_marksheet_data

sample_text = """
Maharashtra State Board Of
Secondary and Higher Secondary Education, Pune

NAGPUR DIVISIONAL BOARD

SECONDARY SCHOOL CERTIFICATE EXAMINATION - STATEMENT OF MARKS

SEAT NO. DIST. & SCHOOL YEAR OF EXAM (MAIN)
123456

CANDIDATE'S FULL NAME
Daharwal Astha Pankaj

CANDIDATE'S MOTHER'S NAME
Chhaya
"""

result = extract_marksheet_data(sample_text)

print("\nExtracted Marksheet Data:")
print(result)