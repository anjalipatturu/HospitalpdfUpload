from models import Case

def get_document_file(db, document_id):
    return db.query(Case).filter(Case.id == document_id).first()

def update_extracted_text(db, document_id, text):
    ...

def update_ai_result(db, document_id, result):
    ...