from datetime import datetime, timezone
import enum
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Enum, Float
from sqlalchemy.orm import relationship
from backend.app.core.database import Base

class IncidentPriority(str, enum.Enum):
    P0 = "P0"  # Critical (Life-threatening, mass casualty, extreme flood/fire)
    P1 = "P1"  # High (Major damage, severe injury risk)
    P2 = "P2"  # Medium (Moderate damage, non-life-threatening)
    P3 = "P3"  # Low (Minor disruption, advisory)

class IncidentStatus(str, enum.Enum):
    REPORTED = "reported"
    VERIFYING = "verifying"
    VERIFIED = "verified"
    DISPATCHED = "dispatched"
    RESOLVED = "resolved"
    CLOSED = "closed"

class Incident(Base):
    __tablename__ = "incidents"

    id = Column(Integer, primary_key=True, index=True)
    incident_number = Column(String(50), unique=True, index=True, nullable=False)
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=True)
    category = Column(String(50), nullable=False, index=True)  # flood, fire, building_collapse, vehicle_accident, etc.
    priority = Column(Enum(IncidentPriority), default=IncidentPriority.P2, nullable=False, index=True)
    status = Column(Enum(IncidentStatus), default=IncidentStatus.REPORTED, nullable=False, index=True)
    
    location_id = Column(Integer, ForeignKey("locations.id"), nullable=False)
    group_id = Column(Integer, ForeignKey("incident_groups.id"), nullable=True)
    
    verified_by_user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    verified_at = Column(DateTime, nullable=True)
    priority_override_reason = Column(String(255), nullable=True)
    
    severity_score = Column(Float, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), index=True)
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    # Relationships
    location = relationship("Location", back_populates="incidents")
    group = relationship("IncidentGroup", back_populates="incidents")
    verified_by_user = relationship("User", back_populates="verified_incidents", foreign_keys=[verified_by_user_id])
    reports = relationship("Report", back_populates="incident", cascade="all, delete-orphan")
    evidence_items = relationship("Evidence", back_populates="incident", cascade="all, delete-orphan")
    ai_analyses = relationship("AIAnalysis", back_populates="incident", cascade="all, delete-orphan")
    assignments = relationship("Assignment", back_populates="incident", cascade="all, delete-orphan")
