from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse, FileResponse
from fastapi.templating import Jinja2Templates

# ✅ 1. Create app instance FIRST
app = FastAPI()

# ✅ 2. Add CORS settings
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # frontend Vite dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Set up Jinja2 templates
templates = Jinja2Templates(directory="templates")

# ✅ 3. Import and include routers AFTER app is defined
from app.api.v1.jobs import router as job_router
app.include_router(job_router, prefix="/api/v1")

# ✅ 4. Optional root route
@app.get("/")
def root():
    return {"message": "Welcome to PDF Tools API"}

# ✅ 5. New: Serve merge interface (no code modified above)
@app.get("/merge-ui", response_class=HTMLResponse)
async def serve_merge_ui(request: Request):
    return templates.TemplateResponse("mergeinterface.html", {"request": request})
