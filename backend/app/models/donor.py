from sqlalchemy import Column, Integer, String, Date, DateTime
from sqlalchemy.sql import func
from app.database.database import Base


class Donor(Base):
    __tablename__ = "donors"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100), nullable=False)

    email = Column(String(100), unique=True, nullable=False)

    password = Column(String(255), nullable=False)

    mobile = Column(String(15), unique=True, nullable=False)

    address = Column(String(255))

    working_address = Column(String(255))

    blood_group = Column(String(5), nullable=False)

    age = Column(Integer)

    weight = Column(Integer)

    disease = Column(String(255), nullable=True)

    last_donation_date = Column(Date, nullable=True)

    status = Column(String(20), default="Active")

    created_at = Column(DateTime(timezone=True), server_default=func.now())