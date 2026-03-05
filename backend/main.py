from fastapi import FastAPI, UploadFile, File, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import shutil
import os

from database import engine, SessionLocal, Base
from models import Case
from pdf_utils import extract_text_from_pdf, extract_text_with_ocr
import crud
import ai_service
from services.extract_text import extract_text_from_binary

Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):

    file_path = f"{UPLOAD_FOLDER}/{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    extracted_text = extract_text_from_pdf(file_path)

    if not extracted_text:
        extracted_text = extract_text_with_ocr(file_path)

    db = SessionLocal()

    new_case = Case(
        file_name=file.filename,
        file_path=file_path,
        extracted_text=extracted_text,
        status="pending"
    )
    db.add(new_case)
    db.commit()
    db.close()

    return {"message": "Uploaded and stored in PostgreSQL successfully"}


@app.get("/")
def home():
    return {"message": "Backend running"}


@app.post("/analyze/{document_id}")
def analyze_document_route(document_id: int, db: Session = Depends(get_db)):

    # 1️⃣ Get PDF from DB
    document = crud.get_document_file(db, document_id)

    # 2️⃣ Extract text
    with open(document.file_path, "rb") as f:
        pdf_binary = f.read()
    text = extract_text_from_binary(pdf_binary)

    # 3️⃣ Save extracted text
    crud.update_extracted_text(db, document_id, text)

    # 4️⃣ Send to AI
    ai_result = ai_service.analyze_with_ai(text)

    # 5️⃣ Save AI result
    crud.update_ai_result(db, document_id, ai_result)

    return {"message": "Analysis complete"}