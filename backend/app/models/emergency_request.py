from sqlalchemy import Column, Integer, String, Date, ForeignKey, DateTime
from sqlalchemy.sql import func
from app.database.database import Base


class EmergencyRequest(Base):

    __tablename__ = "emergency_requests"

    id = Column(Integer, primary_key=True, index=True)

    hospital_id = Column(Integer, ForeignKey("hospitals.id"), nullable=False)

    # Request Details
    patient_name = Column(String(100), nullable=False)

    blood_group = Column(String(5), nullable=False)

    units_required = Column(Integer, nullable=False)

    city = Column(String(100), nullable=False)

    area = Column(String(100), nullable=True)

    hospital_address = Column(String(255), nullable=False)

    priority = Column(String(30), nullable=False)

    required_before = Column(Date)

    # First donor who accepts
    assigned_donor_id = Column(
        Integer,
        ForeignKey("donors.id"),
        nullable=True
    )

    # Request Status
    # OPEN -> ACCEPTED -> COMPLETED / CANCELLED
    status = Column(String(20), default="OPEN")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )