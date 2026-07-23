from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func
from app.database.database import Base


class Hospital(Base):
    __tablename__ = "hospitals"

    id = Column(Integer, primary_key=True, index=True)

    hospital_name = Column(String(200), nullable=False)

    registration_number = Column(String(100), unique=True)

    email = Column(String(100), unique=True)

    password = Column(String(255))

    mobile = Column(String(15))

    address = Column(String(255))
    
    city = Column(String(100), nullable=False)

    license = Column(String(255))

    status = Column(String(20), default="Pending")

    created_at = Column(DateTime(timezone=True), server_default=func.now())