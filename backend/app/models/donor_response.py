from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class DonorResponse(Base):

    __tablename__ = "donor_responses"

    id = Column(Integer, primary_key=True, index=True)

    donor_id = Column(
        Integer,
        ForeignKey("donors.id"),
        nullable=False
    )

    emergency_request_id = Column(
        Integer,
        ForeignKey("emergency_requests.id"),
        nullable=False
    )

    # Unique token for Email Accept/Reject
    token = Column(
        String(100),
        unique=True,
        nullable=False
    )

    response = Column(
        String(20),
        default="Pending"
    )
    # Pending
    # Accepted
    # Rejected
    # Closed

    responded_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )