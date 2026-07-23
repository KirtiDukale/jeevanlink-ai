from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.responses import FileResponse

from app.utils.dependencies import get_db

from app.services.certificate_service import generate_certificate
from app.models.certificate import Certificate
from app.models.donor import Donor
from app.models.hospital import Hospital


router = APIRouter(
    prefix="/certificate",
    tags=["Certificate"]
)



@router.post("/generate")
def create_certificate(

    donor_id:int,

    hospital_id:int,

    db:Session = Depends(get_db)

):

    certificate = generate_certificate(
        donor_id,
        hospital_id,
        db
    )


    return {

        "message":
        "Certificate Generated Successfully",

        "certificate_id":
        certificate.certificate_id,

        "pdf_path":
        certificate.pdf_path

    }



@router.get("/download/{filename}")
def download_certificate(
    filename:str
):

    path = (
        f"app/certificates/{filename}"
    )


    return FileResponse(
        path,
        media_type="application/pdf"
    )

# ------------------------------------
# Verify Certificate
# ------------------------------------

@router.get("/verify/{certificate_id}")
def verify_certificate(
    certificate_id: str,
    db: Session = Depends(get_db)
):

    certificate = db.query(Certificate).filter(
        Certificate.certificate_id == certificate_id
    ).first()

    if certificate is None:
        raise HTTPException(
            status_code=404,
            detail="Certificate Not Found"
        )

    donor = db.query(Donor).filter(
        Donor.id == certificate.donor_id
    ).first()

    hospital = db.query(Hospital).filter(
        Hospital.id == certificate.hospital_id
    ).first()

    return {
        "success": True,
        "verified": True,
        "certificate_id": certificate.certificate_id,
        "donor_name": donor.name,
        "blood_group": donor.blood_group,
        "hospital_name": hospital.hospital_name,
        "generated_at": certificate.created_at
    }