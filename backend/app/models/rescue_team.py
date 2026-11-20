from datetime import datetime, timezone
import enum
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Enum, JSON
from sqlalchemy.orm import relationship
from backend.app.core.database import Base

class TeamAvailability(str, enum.Enum):
    AVAILABLE = "available"
    ASSIGNED = "assigned"
    ON_SCENE = "on_scene"
    OFF_DUTY = "off_duty"

class RescueTeam(Base):
    __tablename__ = "rescue_teams"

    id = Column(Integer, primary_key=True, index=True)
    team_code = Column(String(50), unique=True, index=True, nullable=False)
    name = Column(String(100), nullable=False)
    leader_name = Column(String(100), nullable=False)
    contact_phone = Column(String(20), nullable=False)
    
    current_location_id = Column(Integer, ForeignKey("locations.id"), nullable=False)
    capabilities = Column(JSON, nullable=False)  # e.g. ["water_rescue", "flood_evacuation", "first_aid"]
    availability = Column(Enum(TeamAvailability), default=TeamAvailability.AVAILABLE, nullable=False, index=True)
    capacity = Column(Integer, default=10, nullable=False)  # Maximum simultaneous personnel or rescue capacity
    
    current_assignment_id = Column(Integer, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    # Relationships
    current_location = relationship("Location", back_populates="rescue_teams")
    assignments = relationship("Assignment", back_populates="rescue_team", cascade="all, delete-orphan")
