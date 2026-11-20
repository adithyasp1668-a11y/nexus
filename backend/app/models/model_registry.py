from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Boolean, DateTime, JSON
from backend.app.core.database import Base

class ModelRegistry(Base):
    __tablename__ = "model_registry"

    id = Column(Integer, primary_key=True, index=True)
    model_key = Column(String(50), unique=True, index=True, nullable=False) # e.g. vision_yolo11, speech_whisper, nlp_ner, severity_xgb, duplicate_st
    display_name = Column(String(100), nullable=False)
    version = Column(String(50), nullable=False)
    framework = Column(String(50), nullable=False)  # ultralytics, faster-whisper, transformers, xgboost
    weights_path = Column(String(500), nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
    metrics_summary = Column(JSON, nullable=True)
    fallback_strategy = Column(String(200), nullable=True)
    
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))
