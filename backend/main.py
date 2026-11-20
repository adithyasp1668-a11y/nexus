import os
from contextlib import asynccontextmanager
from fastapi import FastAPI, Depends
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

@app.get("/")
def root():
    return {
        "system": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "tagline": "Every Second Matters. Every Signal Saves Lives.",
        "status": "operational",
        "docs": "/docs"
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
