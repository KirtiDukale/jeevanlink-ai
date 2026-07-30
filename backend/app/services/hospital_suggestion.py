from sqlalchemy.orm import Session

from app.models.blood_transfer import BloodTransfer
from app.models.hospital import Hospital


def find_nearby_hospitals_with_blood(emergency, db: Session):
    # First look for hospitals with accepted transfers for the same blood group.
    accepted = db.query(
        BloodTransfer,
        Hospital
    ).join(
        Hospital,
        BloodTransfer.to_hospital_id == Hospital.id
    ).filter(
        BloodTransfer.blood_group == emergency.blood_group,
        BloodTransfer.status == "Accepted",
        Hospital.city == emergency.city
    ).all()

    hospitals = []

    for transfer, hospital in accepted:
        hospitals.append({
            "hospital_id": hospital.id,
            "hospital_name": hospital.hospital_name,
            "blood_group": transfer.blood_group,
            "units_available": transfer.units,
            "location": hospital.city,
            "status": "Accepted Transfer",
            "distance": "Same City"
        })

    if hospitals:
        return hospitals

    # If no accepted transfers are found, suggest hospitals with pending transfers.
    pending = db.query(
        BloodTransfer,
        Hospital
    ).join(
        Hospital,
        BloodTransfer.to_hospital_id == Hospital.id
    ).filter(
        BloodTransfer.blood_group == emergency.blood_group,
        BloodTransfer.status == "Pending",
        Hospital.city == emergency.city
    ).all()

    for transfer, hospital in pending:
        hospitals.append({
            "hospital_id": hospital.id,
            "hospital_name": hospital.hospital_name,
            "blood_group": transfer.blood_group,
            "units_available": transfer.units,
            "location": hospital.city,
            "status": "Pending Transfer",
            "distance": "Same City"
        })

    return hospitals
