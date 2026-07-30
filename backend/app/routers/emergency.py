from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import secrets

from app.utils.dependencies import get_db, get_current_user
from app.models.emergency_request import EmergencyRequest
from app.models.hospital import Hospital
from app.models.donor_response import DonorResponse
from app.schemas.emergency import EmergencyCreate
from app.services.ai_matching import find_matching_donors
from app.services.email_service import send_email
from app.services.hospital_suggestion import find_nearby_hospitals_with_blood

BACKEND_URL = "http://127.0.0.1:8000"

router = APIRouter(
    prefix="/emergency",
    tags=["Emergency"]
)
router = APIRouter(
    prefix="/emergency",
    tags=["Emergency"]
)


@router.post("/create")
def create_request(
    request: EmergencyCreate,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    hospital = db.query(Hospital).filter(
        Hospital.id == current_user["id"]
    ).first()

    if hospital is None:
        raise HTTPException(
            status_code=404,
            detail="Hospital not found"
        )

    emergency = EmergencyRequest(
        hospital_id=hospital.id,
        blood_group=request.blood_group,
        units_required=request.units_required,
        patient_name=request.patient_name,
        hospital_address=request.hospital_address,
        city=request.city,
        area=request.area or "",
        priority=request.priority,
        status="OPEN"
    )

    db.add(emergency)
    db.commit()
    db.refresh(emergency)

    return {
        "message": "Emergency Request Created Successfully",
        "request_id": emergency.id
    }


@router.get("/my-requests")
def my_requests(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    return db.query(EmergencyRequest).filter(
        EmergencyRequest.hospital_id == current_user["id"]
    ).all()


@router.get("/search/{emergency_id}")
def search_donors(
    emergency_id: int,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    emergency = db.query(EmergencyRequest).filter(
        EmergencyRequest.id == emergency_id,
        EmergencyRequest.hospital_id == current_user["id"]
    ).first()

    if emergency is None:
        raise HTTPException(
            status_code=404,
            detail="Emergency Request Not Found"
        )

    eligible_donors = find_matching_donors(
        emergency_id,
        db
    )

    hospital = db.query(Hospital).filter(
    Hospital.id == emergency.hospital_id
).first()

    if len(eligible_donors) == 0:
        nearby = find_nearby_hospitals_with_blood(
            emergency,
            db
        )

        return {
            "message": "No Eligible Donors Found",
            "eligible_count": 0,
            "notifications": [],
            "nearby_hospitals": nearby,
            "next_step": "Contact nearby hospitals or create a blood transfer request"
        }

    notifications = []

    for donor in eligible_donors:

        message = f"""
🩸 URGENT BLOOD REQUEST

Dear Donor,

A verified hospital near you urgently requires {emergency.blood_group} blood.

🏥 Hospital : {hospital.hospital_name}
🩸 Blood Group : {emergency.blood_group}
🩸 Units Required : {emergency.units_required}
📍 Location : {emergency.city}
⚠️ Priority : {emergency.priority}

Please respond immediately.

[Accept]   [Reject]
"""

        notifications.append({
            "donor_id": donor["id"],
            "donor_name": donor["name"],
            "message": message,
            "status": "Pending"
        })

    return {
        "message": "Eligible Donors Found",
        "eligible_count": len(eligible_donors),
        "notifications": notifications
    }

@router.post("/send-request/{emergency_id}")
def send_request(
    emergency_id: int,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    # Check Emergency Request
    emergency = db.query(EmergencyRequest).filter(
        EmergencyRequest.id == emergency_id,
        EmergencyRequest.hospital_id == current_user["id"]
    ).first()

    if emergency is None:
        raise HTTPException(
            status_code=404,
            detail="Emergency Request Not Found"
        )

    # Get Hospital Details
    hospital = db.query(Hospital).filter(
        Hospital.id == emergency.hospital_id
    ).first()

    # Find Eligible Donors
    eligible_donors = find_matching_donors(
        emergency_id,
        db
    )

    if len(eligible_donors) == 0:
        nearby = find_nearby_hospitals_with_blood(
            emergency,
            db
        )

        return {
            "message": "No Eligible Donors Found",
            "nearby_hospitals": nearby,
            "next_step": "Contact nearby hospitals or create a blood transfer request"
        }

    emails_sent = 0

    for donor in eligible_donors:

        # Already sent?
        existing = db.query(DonorResponse).filter(
            DonorResponse.donor_id == donor["id"],
            DonorResponse.emergency_request_id == emergency_id
        ).first()

        if existing:
            print(f"Already Sent -> {donor['email']}")
            continue

        # Generate Token
        token = secrets.token_urlsafe(32)

        donor_response = DonorResponse(
            donor_id=donor["id"],
            emergency_request_id=emergency_id,
            token=token,
            response="Pending"
        )

        db.add(donor_response)
            # Persist the donor response immediately so the token is saved uniquely
        db.commit()
        db.refresh(donor_response)

        print("Generated token for donor:", donor["email"], token)

        accept_link = f"{BACKEND_URL}/response/accept/{token}"
        reject_link = f"{BACKEND_URL}/response/reject/{token}"

        message = f"""
🩸 URGENT BLOOD REQUEST

Dear {donor["name"]},

A verified hospital near you urgently requires blood.

🏥 Hospital : {hospital.hospital_name}
🩸 Blood Group : {emergency.blood_group}
🩸 Units Required : {emergency.units_required}
📍 City : {emergency.city}
⚠️ Priority : {emergency.priority}

Please click one of the links below.

✅ Accept Donation
{accept_link}

❌ Reject Donation
{reject_link}

❤️ Your timely donation could save a life.

Thank You,
JeevanLink AI Team
"""

        print("=" * 60)
        print("Sending Email To :", donor["email"])
        print("Donor Name :", donor["name"])
        print("=" * 60)

        result = send_email(
            donor["email"],
            "🩸 JeevanLink AI Emergency Blood Request",
            message
        )

        print("EMAIL RESULT :", result)

        if result:
            emails_sent += 1

    db.commit()

    return {
        "message": "Emergency Request Sent Successfully",
        "emails_sent": emails_sent,
        "total_eligible_donors": len(eligible_donors)
    }