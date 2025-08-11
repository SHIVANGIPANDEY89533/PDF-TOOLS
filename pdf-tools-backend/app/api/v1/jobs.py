from fastapi import APIRouter, UploadFile, File ,  Form
from fastapi.responses import FileResponse
import os
import uuid
import time
import shutil
from docx2pdf import convert as docx2pdf_convert
from PyPDF2 import PdfReader, PdfWriter

from pdf2docx import Converter

router = APIRouter()
 #section for pdftoword conversion
@router.post("/convert/pdf-to-word")
async def pdf_to_word(file: UploadFile = File(...)):
    start_time = time.time()

    # Create a temp directory to store uploaded and converted files
    temp_dir = "pdf_to_word"
    os.makedirs(temp_dir, exist_ok=True)

    # Create unique file paths
    pdf_path = os.path.join(temp_dir, f"{uuid.uuid4()}.pdf")
    docx_path = os.path.join(temp_dir, f"{uuid.uuid4()}.docx")

    # Save uploaded file
    with open(pdf_path, "wb") as f:
        f.write(await file.read())

    # Convert PDF to Word
    cv = Converter(pdf_path)
    cv.convert(docx_path, start=0, end=None)
    cv.close()

    end_time = time.time()
    print(f"✅ PDF to Word conversion completed in {end_time - start_time:.2f} seconds")

    return FileResponse(
        docx_path,
        media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        filename="converted.docx"
    )




#section for word to pdf conversion

@router.post("/convert/word-to-pdf")
async def word_to_pdf(file: UploadFile = File(...)):
    start_time = time.time()

    # Temp dir
    temp_dir = "word_to_pdf"
    os.makedirs(temp_dir, exist_ok=True)

    # Save uploaded file
    word_path = os.path.join(temp_dir, f"{uuid.uuid4()}.docx")
    pdf_path = os.path.join(temp_dir, f"{uuid.uuid4()}.pdf")

    with open(word_path, "wb") as f:
        f.write(await file.read())

    # Convert Word to PDF
    docx2pdf_convert(word_path, pdf_path)

    end_time = time.time()
    print(f"✅ Word to PDF conversion completed in {end_time - start_time:.2f} seconds")

    return FileResponse(
        pdf_path,
        media_type="application/pdf",
        filename="converted.pdf"
    )
