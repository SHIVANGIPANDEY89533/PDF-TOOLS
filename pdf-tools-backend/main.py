from fastapi import FastAPI, Request, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse, FileResponse
from fastapi.templating import Jinja2Templates
import json

# Import existing jobs.py (ensure correct path)
from app.api.v1 import jobs

app = FastAPI()

# CORS settings
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # or "*" if needed
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

templates = Jinja2Templates(directory="templates")

# Import and include existing routers
from app.api.v1.jobs import router as job_router
app.include_router(job_router, prefix="/api/v1")

@app.get("/")
def root():
    return {"message": "Welcome to PDF Tools API"}

@app.get("/merge-ui", response_class=HTMLResponse)
async def serve_merge_ui(request: Request):
    return templates.TemplateResponse("mergeinterface.html", {"request": request})


# ===============================
# ADDITION: PDF Preview Endpoint
# ===============================
@app.post("/api/pdf/preview-pdf")
async def preview_pdf(file: UploadFile):
    # Generate previews for PDF pages
    pages, path = jobs.preview_pdf(await file.read())
    return {"pages": pages, "path": path}


# ===============================
# ADDITION: PDF Reorganize Endpoint
# ===============================
@app.post("/api/pdf/reorganize-pdf")
async def reorganize_pdf(
    pdf1: UploadFile = None,
    pdf2: UploadFile = None,
    order: str = Form(...)
):
    pdf1_path, pdf2_path = None, None

    if pdf1:
        pdf1_path = jobs.preview_pdf(await pdf1.read())[1]
    if pdf2:
        pdf2_path = jobs.preview_pdf(await pdf2.read())[1]

    order_data = json.loads(order)
    output_path = jobs.reorganize_pdfs(pdf1_path, pdf2_path, order_data)
    return FileResponse(output_path, filename="Reorganized.pdf")
