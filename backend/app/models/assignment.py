from datetime import datetime, timezone
import enum
from sqlalchemy import Column, Integer, String, Text, Float, DateTime, ForeignKey, Enum
from sqlalchemy.orm import relationship
from backend.app.core.database import Base

class AssignmentStatus(str, enum.Enum):
    RECOMMENDED = "recommended"
    DISPATCHED = "dispatched"
    ON_SCENE = "on_scene"
    COMPLETED = "completed"
    CANCELLED = "cancelled"

class Assignment(Base):
    __tablename__ = "assignments"

    id = Column(Integer, primary_key=True, index=True)
    incident_id = Column(Integer, ForeignKey("incidents.id"), nullable=False)
    rescue_team_id = Column(Integer, ForeignKey("rescue_teams.id"), nullable=False)
    assigned_by_user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    
    status = Column(Enum(AssignmentStatus), default=AssignmentStatus.RECOMMENDED, nullable=False, index=True)
    recommendation_score = Column(Float, nullable=True)  # Explainable score (0-100)
    travel_distance_km = Column(Float, nullable=True)
    estimated_travel_minutes = Column(Float, nullable=True)
    
    dispatch_notes = Column(Text, nullable=True)
    dispatched_at = Column(DateTime, nullable=True)
    arrived_at = Column(DateTime, nullable=True)
    completed_at = Column(DateTime, nullable=True)
    completion_report = Column(Text, nullable=True)
    
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    # Relationships
    incident = relationship("Incident", back_populates="assignments")
    rescue_team = relationship("RescueTeam", back_populates="assignments")
