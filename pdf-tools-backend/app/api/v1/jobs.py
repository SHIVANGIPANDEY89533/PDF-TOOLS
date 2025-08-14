from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from fastapi.responses import FileResponse
import os
import uuid
import time
import shutil
import zipfile
import fitz
from docx2pdf import convert as docx2pdf_convert
from PyPDF2 import PdfReader, PdfWriter
from pdf2docx import Converter
from tempfile import NamedTemporaryFile


router = APIRouter()

# section for pdftoword conversion
@router.post("/convert/pdf-to-word")
async def pdf_to_word(file: UploadFile = File(...)):
    start_time = time.time()
    temp_dir = "pdf_to_word"
    os.makedirs(temp_dir, exist_ok=True)
    pdf_path = os.path.join(temp_dir, f"{uuid.uuid4()}.pdf")
    docx_path = os.path.join(temp_dir, f"{uuid.uuid4()}.docx")

    with open(pdf_path, "wb") as f:
        f.write(await file.read())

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

# section for word to pdf conversion
@router.post("/convert/word-to-pdf")
async def word_to_pdf(file: UploadFile = File(...)):
    start_time = time.time()
    temp_dir = "word_to_pdf"
    os.makedirs(temp_dir, exist_ok=True)
    word_path = os.path.join(temp_dir, f"{uuid.uuid4()}.docx")
    pdf_path = os.path.join(temp_dir, f"{uuid.uuid4()}.pdf")

    with open(word_path, "wb") as f:
        f.write(await file.read())

    docx2pdf_convert(word_path, pdf_path)

    end_time = time.time()
    print(f"✅ Word to PDF conversion completed in {end_time - start_time:.2f} seconds")

    return FileResponse(
        pdf_path,
        media_type="application/pdf",
        filename="converted.pdf"
    )

# lock PDF functionality
@router.post("/lock-pdf")
async def lock_pdf(file: UploadFile = File(...), password: str = Form(...)):
    start_time = time.time()
    temp_dir = "locked_pdfs"
    os.makedirs(temp_dir, exist_ok=True)
    input_pdf_path = os.path.join(temp_dir, f"{uuid.uuid4()}.pdf")
    output_pdf_path = os.path.join(temp_dir, f"locked_{uuid.uuid4()}.pdf")

    with open(input_pdf_path, "wb") as f:
        f.write(await file.read())

    reader = PdfReader(input_pdf_path)
    writer = PdfWriter()
    for page in reader.pages:
        writer.add_page(page)
    writer.encrypt(password)

    with open(output_pdf_path, "wb") as f:
        writer.write(f)

    end_time = time.time()
    print(f"🔒 PDF locked in {end_time - start_time:.2f} seconds")

    return FileResponse(
        output_pdf_path,
        media_type="application/pdf",
        filename="locked.pdf"
    )

# ================================
# NEW: Merge PDF functionality
# ================================
@router.post("/mergePDF")
async def merge_pdf(
    file1: UploadFile = File(...),
    file2: UploadFile = File(...),
    file3: UploadFile = None,
    file4: UploadFile = None
):
    temp_dir = "merged_pdfs"
    os.makedirs(temp_dir, exist_ok=True)
    output_path = os.path.join(temp_dir, f"merged_{uuid.uuid4()}.pdf")
    writer = PdfWriter()

    for file in [file1, file2, file3, file4]:
        if file:
            pdf_path = os.path.join(temp_dir, f"{uuid.uuid4()}.pdf")
            with open(pdf_path, "wb") as f:
                f.write(await file.read())
            reader = PdfReader(pdf_path)
            for page in reader.pages:
                writer.add_page(page)

    with open(output_path, "wb") as f:
        writer.write(f)

    return FileResponse(output_path, media_type="application/pdf", filename="merged.pdf")

# ================================
# EXISTING: Split PDF functionality (per-page split)
# ================================
@router.post("/splitPDF")
async def split_pdf(file: UploadFile = File(...)):
    temp_dir = "split_pdfs"
    os.makedirs(temp_dir, exist_ok=True)
    input_pdf_path = os.path.join(temp_dir, f"{uuid.uuid4()}.pdf")

    with open(input_pdf_path, "wb") as f:
        f.write(await file.read())

    reader = PdfReader(input_pdf_path)
    zip_path = os.path.join(temp_dir, f"split_{uuid.uuid4()}.zip")

    with zipfile.ZipFile(zip_path, "w") as zipf:
        for i, page in enumerate(reader.pages):
            writer = PdfWriter()
            writer.add_page(page)
            page_path = os.path.join(temp_dir, f"page_{i+1}.pdf")
            with open(page_path, "wb") as pf:
                writer.write(pf)
            zipf.write(page_path, f"page_{i+1}.pdf")

    return FileResponse(zip_path, media_type="application/zip", filename="split.zip")


#unlocked pdf functionality 
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/unlock-pdf")
async def unlock_pdf(file: UploadFile = File(...), password: str = Form("")):
    try:
        # Read uploaded file into memory (no need to keep original locked file on disk)
        pdf_bytes = await file.read()
        pdf_doc = fitz.open(stream=pdf_bytes, filetype="pdf")

        # Check if PDF is encrypted
        if pdf_doc.is_encrypted:
            if not password:
                raise HTTPException(status_code=400, detail="Password required for locked PDF")
            if not pdf_doc.authenticate(password):
                raise HTTPException(status_code=400, detail="Invalid password")

        # Save unlocked PDF to a temp file
        output_path = os.path.join(UPLOAD_DIR, f"unlocked_{uuid.uuid4()}.pdf")
        pdf_doc.save(output_path)
        pdf_doc.close()  # Close document to release handle

        return FileResponse(
            output_path,
            media_type="application/pdf",
            filename="unlocked_" + file.filename
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e)) 


# ================================
# NEW: Split PDF WITH RANGES (added at end without changes above)
# ================================
@router.post("/split-pdf-ranges")
async def split_pdf_ranges(file: UploadFile = File(...), ranges: str = Form(...)):
    """
    Split PDF into user-specified ranges.
    ranges: JSON string like [{"from":1,"to":3},{"from":4,"to":5}]
    """
    import json
    temp_dir = "split_pdfs"
    os.makedirs(temp_dir, exist_ok=True)
    input_pdf_path = os.path.join(temp_dir, f"{uuid.uuid4()}.pdf")

    # Save uploaded file temporarily
    with open(input_pdf_path, "wb") as f:
        f.write(await file.read())

    # Parse input ranges
    try:
        ranges = json.loads(ranges)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid ranges format. Must be valid JSON.")

    reader = PdfReader(input_pdf_path)
    zip_path = os.path.join(temp_dir, f"split_range_{uuid.uuid4()}.zip")

    with zipfile.ZipFile(zip_path, "w") as zipf:
        for i, r in enumerate(ranges, start=1):
            start, end = int(r["from"]), int(r["to"])
            writer = PdfWriter()
            for page_num in range(start-1, end):
                if page_num < len(reader.pages):
                    writer.add_page(reader.pages[page_num])
            part_path = os.path.join(temp_dir, f"range_{i}.pdf")
            with open(part_path, "wb") as pf:
                writer.write(pf)
            zipf.write(part_path, f"range_{i}.pdf")

    return FileResponse(zip_path, media_type="application/zip", filename="split_ranges.zip")



@router.post("/reorganize-pdf")
async def reorganize_pdf(file: UploadFile = File(...), page_order: str = Form(...)):
    """
    Reorganize PDF pages in custom order.
    page_order: JSON list of page indices (1-based), e.g. [2,1,3]
    """
    import json
    temp_dir = "reorganized_pdfs"
    os.makedirs(temp_dir, exist_ok=True)
    input_pdf_path = os.path.join(temp_dir, f"{uuid.uuid4()}.pdf")
    output_pdf_path = os.path.join(temp_dir, f"reorganized_{uuid.uuid4()}.pdf")

    # Save uploaded file temporarily
    with open(input_pdf_path, "wb") as f:
        f.write(await file.read())

    # Parse page order
    try:
        page_order = json.loads(page_order)  # Expect list like [2,1,3]
        if not isinstance(page_order, list) or not all(isinstance(i, int) for i in page_order):
            raise ValueError()
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid page order format. Must be JSON list of integers.")

    reader = PdfReader(input_pdf_path)
    writer = PdfWriter()

    # Add pages in given order
    for idx in page_order:
        page_index = idx - 1  # convert 1-based to 0-based
        if 0 <= page_index < len(reader.pages):
            writer.add_page(reader.pages[page_index])
        else:
            raise HTTPException(status_code=400, detail=f"Page index {idx} out of range")

    # Save new PDF
    with open(output_pdf_path, "wb") as f:
        writer.write(f)

    return FileResponse(output_pdf_path, media_type="application/pdf", filename="reorganized.pdf")
