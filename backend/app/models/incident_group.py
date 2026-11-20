from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from backend.app.core.database import Base

class IncidentGroup(Base):
    __tablename__ = "incident_groups"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    primary_category = Column(String(50), nullable=False)
    status = Column(String(50), default="active", nullable=False)
    merged_by_user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    # Relationships
    incidents = relationship("Incident", back_populates="group")
