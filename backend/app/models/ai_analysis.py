from datetime import datetime, timezone
import enum
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Enum, JSON
from sqlalchemy.orm import relationship
from backend.app.core.database import Base

class AnalysisType(str, enum.Enum):
    VISION = "vision"
    SPEECH = "speech"
    NLP = "nlp"
    SEVERITY = "severity"
    DUPLICATE = "duplicate"

class AnalysisStatus(str, enum.Enum):
    PENDING = "pending"
    COMPLETED = "completed"
    FAILED = "failed"
    FALLBACK = "fallback"

class AIAnalysis(Base):
    __tablename__ = "ai_analyses"

    id = Column(Integer, primary_key=True, index=True)
    evidence_id = Column(Integer, ForeignKey("evidence.id"), nullable=True)
    report_id = Column(Integer, ForeignKey("reports.id"), nullable=True)
    incident_id = Column(Integer, ForeignKey("incidents.id"), nullable=True)
    
    analysis_type = Column(Enum(AnalysisType), nullable=False, index=True)
    model_name = Column(String(100), nullable=False)
    model_version = Column(String(50), nullable=False)
    inference_time_ms = Column(Float, nullable=True)
    
    raw_output = Column(JSON, nullable=True)
    structured_output = Column(JSON, nullable=False)  # Extracted classes, bbox, text, confidence, priority, etc.
    confidence_score = Column(Float, nullable=True)
    
    status = Column(Enum(AnalysisStatus), default=AnalysisStatus.COMPLETED, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), index=True)

    # Relationships
    evidence = relationship("Evidence", back_populates="ai_analyses")
    report = relationship("Report", back_populates="ai_analyses")
    incident = relationship("Incident", back_populates="ai_analyses")
