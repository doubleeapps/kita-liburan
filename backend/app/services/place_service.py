from typing import List, Optional, Tuple
import pandas as pd
from app.data.store import store
from app.models.place import PlaceResponse

class PlaceService:
    @staticmethod
    def get_all_places(
        city: Optional[str] = None,
        category: Optional[str] = None,
        min_price: Optional[int] = None,
        max_price: Optional[int] = None,
        search: Optional[str] = None,
        sort_by: Optional[str] = None,
        page: int = 1,
        limit: int = 10
    ) -> Tuple[List[PlaceResponse], int]:
        df = store.places.copy()

        # Filtering
        if city:
            df = df[df['City'].str.lower() == city.lower()]
        if category:
            df = df[df['Category'].str.lower() == category.lower()]
        if min_price is not None:
            df = df[df['Price'] >= min_price]
        if max_price is not None:
            df = df[df['Price'] <= max_price]
        if search:
            df = df[df['Place_Name'].str.contains(search, case=False) | 
                    df['Description'].str.contains(search, case=False)]

        # Sorting
        if sort_by:
            if sort_by == 'price_asc':
                df = df.sort_values('Price', ascending=True)
            elif sort_by == 'price_desc':
                df = df.sort_values('Price', ascending=False)
            elif sort_by == 'rating_desc':
                df = df.sort_values('Rating', ascending=False)

        total = len(df)
        
        # Pagination
        start = (page - 1) * limit
        end = start + limit
        df_paged = df.iloc[start:end]

        places = []
        for _, row in df_paged.iterrows():
            # Replace NaN with None for JSON compliance
            data = row.where(pd.notnull(row), None).to_dict()
            places.append(PlaceResponse(**data))

        return places, total

    @staticmethod
    def get_place_by_id(place_id: int) -> Optional[PlaceResponse]:
        df = store.places
        place_row = df[df['Place_Id'] == place_id]
        
        if place_row.empty:
            return None
            
        data = place_row.iloc[0].where(pd.notnull(place_row.iloc[0]), None).to_dict()
        return PlaceResponse(**data)

    @staticmethod
    def get_categories() -> List[str]:
        return sorted(store.places['Category'].unique().tolist())

    @staticmethod
    def get_cities() -> List[str]:
        return sorted(store.places['City'].unique().tolist())

place_service = PlaceService()
