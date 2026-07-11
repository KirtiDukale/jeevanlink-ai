from sqlalchemy import Column, Integer, String, Date, ForeignKey, DateTime
from sqlalchemy.sql import func
from app.database.database import Base


class EmergencyRequest(Base):

    __tablename__ = "emergency_requests"

    id = Column(Integer, primary_key=True, index=True)

    hospital_id = Column(Integer, ForeignKey("hospitals.id"))

    blood_group = Column(String(5))

    units_required = Column(Integer)

    priority = Column(String(20))

    required_before = Column(Date)

    status = Column(String(20), default="Pending")

    created_at = Column(DateTime(timezone=True), server_default=func.now())