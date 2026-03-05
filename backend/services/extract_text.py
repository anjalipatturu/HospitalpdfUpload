from PyPDF2 import PdfReader
import io

def extract_text_from_binary(pdf_binary):

    pdf_file = io.BytesIO(pdf_binary)
    reader = PdfReader(pdf_file)

    text = ""

    for page in reader.pages:
        content = page.extract_text()
        if content:
            text += content

    return text