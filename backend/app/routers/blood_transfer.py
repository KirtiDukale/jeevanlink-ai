from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.utils.dependencies import get_db

from app.models.blood_transfer import BloodTransfer
from app.models.hospital import Hospital
from app.models.emergency_request import EmergencyRequest

from app.schemas.blood_transfer import BloodTransferCreate

router = APIRouter(
    prefix="/blood-transfer",
    tags=["Blood Transfer"]
)


# ------------------------------------
# Create Blood Transfer Request
# ------------------------------------

@router.post("/create")
def create_blood_transfer(
    transfer: BloodTransferCreate,
    db: Session = Depends(get_db)
):

    # Check Emergency Request
    request = db.query(EmergencyRequest).filter(
        EmergencyRequest.id == transfer.request_id
    ).first()

    if request is None:
        raise HTTPException(
            status_code=404,
            detail="Emergency Request Not Found"
        )

    # Check Source Hospital
    source = db.query(Hospital).filter(
        Hospital.id == transfer.from_hospital_id
    ).first()

    if source is None:
        raise HTTPException(
            status_code=404,
            detail="Source Hospital Not Found"
        )

    # Check Destination Hospital
    destination = db.query(Hospital).filter(
        Hospital.id == transfer.to_hospital_id
    ).first()

    if destination is None:
        raise HTTPException(
            status_code=404,
            detail="Destination Hospital Not Found"
        )

    blood_transfer = BloodTransfer(
        request_id=transfer.request_id,
        from_hospital_id=transfer.from_hospital_id,
        to_hospital_id=transfer.to_hospital_id,
        blood_group=transfer.blood_group,
        units=transfer.units,
        status="Pending"
    )

    db.add(blood_transfer)
    db.commit()
    db.refresh(blood_transfer)

    return {
        "message": "Blood Transfer Request Created Successfully",
        "transfer_id": blood_transfer.id
    }


# ------------------------------------
# Accept Blood Transfer
# ------------------------------------

@router.put("/accept/{transfer_id}")
def accept_transfer(
    transfer_id: int,
    db: Session = Depends(get_db)
):

    transfer = db.query(BloodTransfer).filter(
        BloodTransfer.id == transfer_id
    ).first()

    if transfer is None:
        raise HTTPException(
            status_code=404,
            detail="Blood Transfer Request Not Found"
        )

    if transfer.status == "Accepted":
        raise HTTPException(
            status_code=400,
            detail="Transfer Already Accepted"
        )

    transfer.status = "Accepted"

    db.commit()

    return {
        "message": "Blood Transfer Accepted Successfully"
    }


# ------------------------------------
# Reject Blood Transfer
# ------------------------------------

@router.put("/reject/{transfer_id}")
def reject_transfer(
    transfer_id: int,
    db: Session = Depends(get_db)
):

    transfer = db.query(BloodTransfer).filter(
        BloodTransfer.id == transfer_id
    ).first()

    if transfer is None:
        raise HTTPException(
            status_code=404,
            detail="Blood Transfer Request Not Found"
        )

    if transfer.status == "Rejected":
        raise HTTPException(
            status_code=400,
            detail="Transfer Already Rejected"
        )

    transfer.status = "Rejected"

    db.commit()

    return {
        "message": "Blood Transfer Rejected Successfully"
    }


# ------------------------------------
# Get All Blood Transfers
# ------------------------------------

@router.get("/all")
def get_all_transfers(
    db: Session = Depends(get_db)
):

    transfers = db.query(BloodTransfer).all()

    return transfers


# ------------------------------------
# Get Single Blood Transfer
# ------------------------------------

@router.get("/{transfer_id}")
def get_transfer(
    transfer_id: int,
    db: Session = Depends(get_db)
):

    transfer = db.query(BloodTransfer).filter(
        BloodTransfer.id == transfer_id
    ).first()

    if transfer is None:
        raise HTTPException(
            status_code=404,
            detail="Blood Transfer Not Found"
        )

    return transfer