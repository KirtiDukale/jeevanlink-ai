from sqlalchemy import Column, Integer, Date, String, ForeignKey
from app.database.database import Base


class DonationHistory(Base):

    __tablename__ = "donation_history"

    id = Column(Integer, primary_key=True, index=True)

    donor_id = Column(Integer, ForeignKey("donors.id"))

    hospital_id = Column(Integer, ForeignKey("hospitals.id"))

    request_id = Column(Integer, ForeignKey("emergency_requests.id"))

    donation_date = Column(Date)

    status = Column(String(20), default="Completed")