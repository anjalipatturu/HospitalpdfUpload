from PyPDF2 import PdfReader
import pytesseract
from pdf2image import convert_from_path

def extract_text_from_pdf(file_path):
    reader = PdfReader(file_path)
    text = ""

    for page in reader.pages:
        if page.extract_text():
            text += page.extract_text()

    return text.strip()

def extract_text_with_ocr(file_path):
    images = convert_from_path(file_path)
    text = ""

    for image in images:
        text += pytesseract.image_to_string(image)

    return text.strip()