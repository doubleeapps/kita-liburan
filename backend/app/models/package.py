from pydantic import BaseModel
from typing import List, Optional
from app.models.place import PlaceResponse

class PackageBase(BaseModel):
    Package: int
    City: str
    Place_Tourism1: str
    Place_Tourism2: str
    Place_Tourism3: str
    Place_Tourism4: Optional[str] = None
    Place_Tourism5: Optional[str] = None

class PackageResponse(BaseModel):
    id: int
    city: str
    places: List[PlaceResponse]
    total_price: int
