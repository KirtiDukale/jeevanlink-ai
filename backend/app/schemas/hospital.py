from pydantic import BaseModel, EmailStr


class HospitalCreate(BaseModel):
    hospital_name: str
    registration_number: str
    email: EmailStr
    password: str
    mobile: str
    address: str
    license: str


class HospitalUpdate(BaseModel):
    hospital_name: str
    mobile: str
    address: str


class HospitalResponse(BaseModel):
    id: int
    hospital_name: str
    registration_number: str
    email: EmailStr
    mobile: str
    address: str
    status: str

    class Config:
        from_attributes = True