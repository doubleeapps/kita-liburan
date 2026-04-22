from fastapi import APIRouter
from app.data.store import store

router = APIRouter(prefix="/api/stats", tags=["stats"])

@router.get("/overview")
async def get_stats_overview():
    df_places = store.places
    
    return {
        "total_places": len(df_places),
        "total_cities": df_places['City'].nunique(),
        "total_categories": df_places['Category'].nunique(),
        "cities": df_places['City'].unique().tolist(),
        "categories": df_places['Category'].unique().tolist(),
        "avg_rating": round(df_places['Rating'].mean(), 2)
    }
