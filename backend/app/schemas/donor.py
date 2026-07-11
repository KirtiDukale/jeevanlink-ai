from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import date


class DonorCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    mobile: str
    address: str
    working_address: str
    blood_group: str
    age: int
    weight: int
    disease: Optional[str] = None


class DonorUpdate(BaseModel):
    name: str
    mobile: str
    address: str
    working_address: str
    age: int
    weight: int
    disease: Optional[str] = None


class DonorResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    mobile: str
    blood_group: str
    age: int
    weight: int
    disease: Optional[str]
    last_donation_date: Optional[date]
    status: str

    class Config:
        from_attributes = True