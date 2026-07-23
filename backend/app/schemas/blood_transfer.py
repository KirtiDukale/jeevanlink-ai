from pydantic import BaseModel


class BloodTransferCreate(BaseModel):

    request_id: int

    from_hospital_id: int

    to_hospital_id: int

    blood_group: str

    units: int