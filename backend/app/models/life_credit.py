from sqlalchemy import Column, Integer, String, ForeignKey
from app.database.database import Base


class LifeCredit(Base):

    __tablename__ = "life_credits"

    id = Column(Integer, primary_key=True, index=True)

    donor_id = Column(Integer, ForeignKey("donors.id"))

    credits = Column(Integer, default=0)

    badge = Column(String(50), default="Bronze")