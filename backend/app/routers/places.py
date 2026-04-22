from fastapi import APIRouter, Query, HTTPException
from typing import Optional, List
from app.services.place_service import place_service
from app.models.place import PlaceResponse, PlaceListResponse

router = APIRouter(prefix="/api/places", tags=["places"])

@router.get("", response_model=PlaceListResponse)
async def get_places(
    city: Optional[str] = None,
    category: Optional[str] = None,
    min_price: Optional[int] = None,
    max_price: Optional[int] = None,
    search: Optional[str] = None,
    sort_by: Optional[str] = None,
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100)
):
    places, total = place_service.get_all_places(
        city=city,
        category=category,
        min_price=min_price,
        max_price=max_price,
        search=search,
        sort_by=sort_by,
        page=page,
        limit=limit
    )
    
    total_pages = (total + limit - 1) // limit
    
    return {
        "data": places,
        "total": total,
        "page": page,
        "limit": limit,
        "total_pages": total_pages
    }

@router.get("/categories", response_model=List[str])
async def get_categories():
    return place_service.get_categories()

@router.get("/cities", response_model=List[str])
async def get_cities():
    return place_service.get_cities()

@router.get("/{place_id}", response_model=PlaceResponse)
async def get_place_detail(place_id: int):
    place = place_service.get_place_by_id(place_id)
    if not place:
        raise HTTPException(status_code=404, detail="Place not found")
    return place

@router.get("/{place_id}/similar", response_model=List[PlaceResponse])
async def get_similar_places(place_id: int, limit: int = Query(5, ge=1, le=20)):
    from app.services.recommendation import recommendation_service
    return recommendation_service.get_similar_places(place_id, limit=limit)
