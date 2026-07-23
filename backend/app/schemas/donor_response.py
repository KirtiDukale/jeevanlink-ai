# from pydantic import BaseModel
# from typing import Literal


# class DonorResponseCreate(BaseModel):

#     emergency_request_id: int

#     response: Literal["Accepted", "Rejected"]
from pydantic import BaseModel


class DonorResponseBase(BaseModel):
    token: str


class DonorResponseOut(BaseModel):
    id: int
    donor_id: int
    emergency_request_id: int
    response: str

    class Config:
        from_attributes = True