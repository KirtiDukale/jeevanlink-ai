from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class BloodTransfer(Base):

    __tablename__ = "blood_transfers"

    id = Column(Integer, primary_key=True, index=True)

    request_id = Column(
        Integer,
        ForeignKey("emergency_requests.id")
    )

    from_hospital_id = Column(
        Integer,
        ForeignKey("hospitals.id")
    )

    to_hospital_id = Column(
        Integer,
        ForeignKey("hospitals.id")
    )

    blood_group = Column(String(5))

    units = Column(Integer)

    status = Column(
        String(30),
        default="Pending"
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )