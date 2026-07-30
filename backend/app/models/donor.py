from sqlalchemy import Column, Integer, String, Boolean, DateTime, Date
from sqlalchemy.sql import func

from app.database.database import Base


class Donor(Base):

    __tablename__ = "donors"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100), nullable=False)

    email = Column(String(100), unique=True)

    password = Column(String(255))

    mobile = Column(String(15))
    

    address = Column(String(255))

    working_address = Column(String(255))

    city = Column(String(100))

    area = Column(String(100), nullable=True)

    pincode = Column(String(10))

    

    blood_group = Column(String(5))

    age = Column(Integer, nullable=False)

    weight = Column(Integer, nullable=False)

    disease = Column(String(255), nullable=True)

    status = Column(String(20), default="Active")

    last_donation_date = Column(Date, nullable=True)

    is_available = Column(Boolean, default=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )