from pydantic import BaseModel
from typing import Optional, List

class PlaceBase(BaseModel):
    Place_Id: int
    Place_Name: str
    Description: str
    Category: str
    City: str
    Price: int
    Rating: float
    Time_Minutes: Optional[float] = None
    Lat: float
    Long: float

class PlaceResponse(PlaceBase):
    image_url: Optional[str] = None

class PlaceListResponse(BaseModel):
    data: List[PlaceResponse]
    total: int
    page: int
    limit: int
    total_pages: int
