from fastapi import APIRouter
from typing import Optional, List
from app.services.package_service import package_service
from app.models.package import PackageResponse

router = APIRouter(prefix="/api/packages", tags=["packages"])

@router.get("", response_model=List[PackageResponse])
async def get_packages(city: Optional[str] = None):
    return package_service.get_all_packages(city=city)
