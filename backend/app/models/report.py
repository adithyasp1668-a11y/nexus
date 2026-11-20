from datetime import datetime, timezone
import enum
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Enum
from sqlalchemy.orm import relationship
from backend.app.core.database import Base

class ReportSource(str, enum.Enum):
    WEB = "web"
    MOBILE = "mobile"
    VOICE = "voice"
    OFFLINE_SYNC = "offline_sync"

class ReportLanguage(str, enum.Enum):
    EN = "en"
    KN = "kn"
    HI = "hi"

class Report(Base):
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)
    report_number = Column(String(50), unique=True, index=True, nullable=False)
    incident_id = Column(Integer, ForeignKey("incidents.id"), nullable=True)
    citizen_user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    
    raw_text = Column(Text, nullable=False)
    source_type = Column(Enum(ReportSource), default=ReportSource.WEB, nullable=False)
    language = Column(Enum(ReportLanguage), default=ReportLanguage.EN, nullable=False)
    
    location_id = Column(Integer, ForeignKey("locations.id"), nullable=False)
    original_timestamp = Column(DateTime, nullable=False)
    sync_status = Column(String(20), default="synced", nullable=False)  # synced, pending
    
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), index=True)

    # Relationships
    incident = relationship("Incident", back_populates="reports")
    citizen = relationship("User", back_populates="reports", foreign_keys=[citizen_user_id])
    location = relationship("Location", back_populates="reports")
    evidence_items = relationship("Evidence", back_populates="report", cascade="all, delete-orphan")
    ai_analyses = relationship("AIAnalysis", back_populates="report", cascade="all, delete-orphan")
