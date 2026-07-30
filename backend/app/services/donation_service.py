
from datetime import date
from sqlalchemy.orm import Session

from app.models.emergency_request import EmergencyRequest
from app.models.donor import Donor
from app.models.life_credit import LifeCredit
from app.models.donation_history import DonationHistory
from app.models.certificate import Certificate


def complete_donation(
    donor_id: int,
    hospital_id: int,
    request_id: int,
    db: Session
):

    # -----------------------------
    # Get Donor & Emergency Request
    # -----------------------------
    donor = db.query(Donor).filter(
        Donor.id == donor_id
    ).first()

    emergency = db.query(EmergencyRequest).filter(
        EmergencyRequest.id == request_id
    ).first()

    if donor is None:
        raise Exception("Donor not found")

    if emergency is None:
        raise Exception("Emergency Request not found")

    # -----------------------------
    # Update Life Credits
    # -----------------------------
    credit = db.query(LifeCredit).filter(
        LifeCredit.donor_id == donor_id
    ).first()

    if credit:

        credit.credits += 10

        if credit.credits >= 100:
            credit.badge = "Gold"

        elif credit.credits >= 50:
            credit.badge = "Silver"

        else:
            credit.badge = "Bronze"

    else:

        credit = LifeCredit(
            donor_id=donor_id,
            credits=10,
            badge="Bronze"
        )

        db.add(credit)

    # -----------------------------
    # Donation History
    # -----------------------------
    history = DonationHistory(

        donor_id=donor_id,

        hospital_id=hospital_id,

        request_id=request_id,

        donation_date=date.today(),

        status="Completed"

    )

    db.add(history)

    # -----------------------------
    # Certificate
    # -----------------------------
    certificate = Certificate(

        donor_id=donor_id,

        hospital_id=hospital_id,

        certificate_id=f"CERT-{donor_id}-{request_id}",

        pdf_path="certificate.pdf"

    )

    db.add(certificate)

    # -----------------------------
    # Update Emergency Status
    # -----------------------------
    emergency.status = "COMPLETED"

    # -----------------------------
    # Update Donor Availability
    # -----------------------------
    donor.is_available = False
    donor.last_donation_date = date.today()

    # -----------------------------
    # Save Changes
    # -----------------------------
    db.commit()

    db.refresh(credit)
    db.refresh(history)
    db.refresh(certificate)

    return {
        "success": True,
        "message": "Donation Completed Successfully",
        "credits_added": 10,
        "total_credits": credit.credits,
        "badge": credit.badge,
        "certificate_id": certificate.certificate_id
    }