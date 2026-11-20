import os
from contextlib import asynccontextmanager
from fastapi import FastAPI, Depends, Response, Header
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from backend.app.core.config import settings
from backend.app.core.database import Base, engine, get_db
from backend.app.models import Incident, User, RescueTeam, ModelRegistry

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Ensure tables exist
    Base.metadata.create_all(bind=engine)
    yield

# Initialize FastAPI App
app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="NEXUS AI - National Emergency Intelligence, Coordination & Unified Response System",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ensure upload directory exists and mount static files
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

# Frontend production build distribution
FRONTEND_DIST = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend", "dist"))
ASSETS_DIR = os.path.join(FRONTEND_DIST, "assets")
if os.path.exists(ASSETS_DIR):
    app.mount("/assets", StaticFiles(directory=ASSETS_DIR), name="assets")

@app.get("/favicon.ico", include_in_schema=False)
def favicon():
    return Response(status_code=204)

@app.get("/app", include_in_schema=False)
def serve_app():
    index_path = os.path.join(FRONTEND_DIST, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return {"message": "Frontend build not found. Run 'npm run build' inside frontend/"}

@app.get("/")
def root(accept: str = Header(default="")):
    index_path = os.path.join(FRONTEND_DIST, "index.html")
    if isinstance(accept, str) and "text/html" in accept and os.path.exists(index_path):
        return FileResponse(index_path)
    return {
        "system": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "tagline": "Every Second Matters. Every Signal Saves Lives.",
        "status": "operational",
        "docs": "/docs",
        "web_app": "/app"
    }

@app.get("/health")
def health_check(db: Session = Depends(get_db)):
    # Check DB connectivity
    try:
        user_count = db.query(User).count()
        return {
            "status": "healthy",
            "database": "connected",
            "registered_users": user_count
        }
    except Exception as e:
        return {
            "status": "degraded",
            "database": f"error: {str(e)}"
        }

@app.get("/api/v1/system-status")
def system_status(db: Session = Depends(get_db)):
    """System diagnostic and AI model registry status"""
    models = db.query(ModelRegistry).all()
    incidents_total = db.query(Incident).count()
    teams_total = db.query(RescueTeam).count()
    
    return {
        "status": "operational",
        "version": settings.VERSION,
        "environment": settings.ENVIRONMENT,
        "metrics": {
            "total_incidents": incidents_total,
            "rescue_teams": teams_total,
        },
        "ai_model_registry": [
            {
                "key": m.model_key,
                "name": m.display_name,
                "version": m.version,
                "framework": m.framework,
                "active": m.is_active,
                "fallback": m.fallback_strategy,
            }
            for m in models
        ]
    }
