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
import json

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


#re-organize section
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
import json

router = APIRouter()

# ================================
# EXISTING ENDPOINTS (unchanged)
# ================================
# (keep your existing pdf-to-word, word-to-pdf, lock/unlock, split/merge etc. unchanged)
# ... [NO CHANGES TO YOUR EXISTING CODE ABOVE] ...


# ===========================================
# NEW: Upload a PDF and return its page previews
# ===========================================
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload-pdf-preview")
async def upload_pdf_preview(file: UploadFile = File(...)):
    """
    Uploads a PDF, stores it temporarily, and returns previews of its pages.
    """
    try:
        # Save uploaded PDF to temp folder
        file_id = str(uuid.uuid4())
        pdf_path = os.path.join(UPLOAD_DIR, f"{file_id}.pdf")
        with open(pdf_path, "wb") as f:
            f.write(await file.read())

        # Generate page previews using PyMuPDF
        doc = fitz.open(pdf_path)
        pages = []
        for i, page in enumerate(doc):
            pix = page.get_pixmap(matrix=fitz.Matrix(0.2, 0.2))
            img_name = f"{file_id}_{i}.png"
            img_path = os.path.join(UPLOAD_DIR, img_name)
            pix.save(img_path)
            pages.append({
                "id": f"{file_id}_{i}",
                "previewUrl": f"/static/{img_name}",
                "pageNumber": i + 1
            })
        doc.close()

        return {
            "fileId": file_id,
            "pages": pages
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process PDF: {str(e)}")


# =====================================================
# NEW: Merge/Reorganize two uploaded PDFs in custom order
# =====================================================
@router.post("/merge-reorganized-pdfs")
async def merge_reorganized_pdfs(
    pdf1_id: str = Form(None),
    pdf2_id: str = Form(None),
    order: str = Form(...)
):
    """
    Takes two uploaded PDF ids and a custom order list, 
    merges pages into a single reorganized PDF.
    order: JSON list like 
      [{"source":"pdf1","pageNumber":1},{"source":"pdf2","pageNumber":2}]
    """
    try:
        order_list = json.loads(order)
        if not isinstance(order_list, list):
            raise ValueError()
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid order format. Must be JSON list.")

    # Resolve paths of uploaded files
    pdf1_path = os.path.join(UPLOAD_DIR, f"{pdf1_id}.pdf") if pdf1_id else None
    pdf2_path = os.path.join(UPLOAD_DIR, f"{pdf2_id}.pdf") if pdf2_id else None

    if pdf1_id and not os.path.exists(pdf1_path):
        raise HTTPException(status_code=404, detail="PDF 1 not found")
    if pdf2_id and not os.path.exists(pdf2_path):
        raise HTTPException(status_code=404, detail="PDF 2 not found")

    sources = {
        "pdf1": PdfReader(pdf1_path) if pdf1_path else None,
        "pdf2": PdfReader(pdf2_path) if pdf2_path else None
    }

    writer = PdfWriter()
    for item in order_list:
        src = item.get("source")
        pg = int(item.get("pageNumber", 0)) - 1
        if src not in sources or sources[src] is None:
            raise HTTPException(status_code=400, detail=f"Invalid source: {src}")
        if not (0 <= pg < len(sources[src].pages)):
            raise HTTPException(status_code=400, detail=f"Invalid page number {pg+1} for {src}")
        writer.add_page(sources[src].pages[pg])

    output_path = os.path.join(UPLOAD_DIR, f"reorganized_{uuid.uuid4()}.pdf")
    with open(output_path, "wb") as f:
        writer.write(f)

    return FileResponse(output_path, media_type="application/pdf", filename="reorganized.pdf")
