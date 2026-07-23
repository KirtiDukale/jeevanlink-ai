from app.database.database import Base, engine

from app.models.admin import Admin
# from app.models.donor import Donor
from app.models.hospital import Hospital
from app.models.emergency_request import EmergencyRequest
from app.models.donation_history import DonationHistory
from app.models.life_credit import LifeCredit
from app.models.certificate import Certificate
from app.models.donor_response import DonorResponse
from app.models.blood_transfer import BloodTransfer

def init_database():
    Base.metadata.create_all(bind=engine)