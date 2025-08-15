from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates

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

# Import and include routers
from app.api.v1.jobs import router as job_router
app.include_router(job_router, prefix="/api/v1")

@app.get("/")
def root():
    return {"message": "Welcome to PDF Tools API"}

@app.get("/merge-ui", response_class=HTMLResponse)
async def serve_merge_ui(request: Request):
    return templates.TemplateResponse("mergeinterface.html", {"request": request})
