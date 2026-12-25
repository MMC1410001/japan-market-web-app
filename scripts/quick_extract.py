# Install/Import Dependencies
import easyocr
import pytesseract
from pdf2image import convert_from_path
from fuzzywuzzy import fuzz
import numpy as np
import sys
import os
import shutil

# Initialize EasyOCR
reader = easyocr.Reader(['en'], gpu=False)

# Ensure Poppler is correctly referenced on macOS
POPPLER_PATH = "/usr/local/bin"

def categorize_page(image):
    # Extract text using both EasyOCR and Tesseract for robustness
    text_easyocr = " ".join(reader.readtext(np.array(image), detail=0))
    text_tesseract = pytesseract.image_to_string(image)
    combined_text = (text_easyocr + " " + text_tesseract).upper()

    # Define categories with key phrases for matching
    categories = {
        "NOTES": [
            "KOSRAE STATE HOSPITAL OUT-PATIENT NOTES", "OUT-PATIENT NOTES",
            "CLINICAL RECORD DOCTORS-ORDERS (SIGN ALL ORDERS) DATE & TIME: DRUG ORDERS",
            "DOCTORS-ORDERS", "CLIN REC DOCTORS ORDERS", "DOCTOR'S ORDERS", "DRUG ORDERS",
            "KOSRAE STATE HOSPITAL DOCTOR'S ORDERS", "CLINICAL RECORD DOCTOR"
        ],
        "CLINICAL_RECORDS_BRIEF": [
            "CLINICAL RECORD BRIEF", "CLINICAL RECORD-BRIEF", "CLIN RECORD BRIEF",
            "CLINICAL REC BRIEF", "CLIN REC-BRIEF",
            "TRUST TERRITORY OF THE PACIFIC ISLANDS CLINICAL RECORD BRIEF",
            "TRUST TERRITORY CLINICAL RECORD BRIEF",
            "DEPARTMENT OF HEALTH SERVICES CLINICAL RECORD BRIEF",
            "TRUST TERRITORY OF THE PACIFIC ISLANDS CLINICAL RECORD",
            "TRUST TERRITORY CLINICAL RECORD",
            "DEPARTMENT OF HEALTH SERVICES CLINICAL RECORD",
            "CLINICAL RECORD BRIEF TRUST TERRITORY",
            "CLINICAL RECORD TRUST TERRITORY"
        ],
        "DISCHARGE_RECORDS": [
            "HOSPITAL DISCHARGE RECORD", "HOSP DISCHARGE", "DISCHARGE RECORD", 
            "DISCHARGE SUMMARY", "DISCHARGE FORM", "DISCH REC"
        ],
        "INPATIENT_TREATMENT_RECORD_COVER_SHEET": [
            "INPATIENT TREATMENT RECORD COVER SHEET", "INPAT TREATMENT RECORD COVER",
            "INPATIENT TREAT REC COVER SHEET", "INPAT TREAT COVER SHEET"
        ],
        "LABS": [
            "ARTHUR SIGRAH MEMORIAL HOSPITAL", "ARTHUR SIGRAH HOSPITAL", "SIGRAH MEMORIAL HOSPITAL"
        ],
        "INPATIENT_MEDICAL_CHART": [
            "INPATIENT MEDICAL CHART", "INPATIENT CHART", "MEDICAL CHART", "INPAT MED CHART"
        ]
    }

    # Check categories in order of priority
    for category in ["DISCHARGE_RECORDS", "CLINICAL_RECORDS_BRIEF", "NOTES", 
                     "INPATIENT_TREATMENT_RECORD_COVER_SHEET", "LABS", "INPATIENT_MEDICAL_CHART"]:
        phrases = categories[category]
        for phrase in phrases:
            if fuzz.partial_ratio(phrase, combined_text) > 75:  # Fuzzy matching threshold
                return category

    # Default to NOTES if no match
    return "NOTES"

def quick_extract(base_input_folder=os.path.join(os.path.expanduser("~"), "Downloads", "pat"), 
                  base_output_folder="discharge_pages"):
    # Clear and recreate output folder
    if os.path.exists(base_output_folder):
        shutil.rmtree(base_output_folder)
    os.makedirs(base_output_folder)

    # Get all PDF files from the input folder
    pdf_paths = [os.path.join(base_input_folder, f) for f in os.listdir(base_input_folder) 
                 if f.lower().endswith('.pdf')]
    
    if not pdf_paths:
        print(f"No PDF files found in {base_input_folder}")
        return

    skipped_log = []

    for pdf_path in pdf_paths:
        pdf_name = os.path.splitext(os.path.basename(pdf_path))[0]
        print(f"\nProcessing {pdf_path}")
        try:
            images = convert_from_path(pdf_path, dpi=300, poppler_path=POPPLER_PATH)
        except Exception as e:
            print(f"Error converting {pdf_path}: {e}")
            continue

        for i, image in enumerate(images):
            page_num = i + 1
            category = categorize_page(image)

            # Create output folder structure
            output_folder = os.path.join(base_output_folder, category, pdf_name)
            os.makedirs(output_folder, exist_ok=True)
            
            # Save the categorized page
            output_path = os.path.join(output_folder, f"{pdf_name}_{category.lower()}_page{page_num}.png")
            image.save(output_path)
            print(f"Saved: {pdf_name}/{category}/page_{page_num}")

    # Log skipped pages
    with open("skipped_pages.txt", "w", encoding="utf-8") as f:
        f.write("No pages skipped—all assigned to a category.")
    print("Processing complete. Check the 'discharge_pages' folder for results.")

if __name__ == "__main__":
    quick_extract()
