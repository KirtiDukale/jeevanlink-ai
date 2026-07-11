from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.sql import func
from app.database.database import Base


class Certificate(Base):

    __tablename__ = "certificates"

    id = Column(Integer, primary_key=True, index=True)

    donor_id = Column(Integer, ForeignKey("donors.id"))

    hospital_id = Column(Integer, ForeignKey("hospitals.id"))

    certificate_id = Column(String(100), unique=True)

    pdf_path = Column(String(255))

    created_at = Column(DateTime(timezone=True), server_default=func.now())