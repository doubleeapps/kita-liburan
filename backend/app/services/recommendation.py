from typing import List
import pandas as pd
import numpy as np
from app.data.store import store
from app.models.place import PlaceResponse

class RecommendationService:
    @staticmethod
    def get_similar_places(place_id: int, limit: int = 5) -> List[PlaceResponse]:
        df = store.places.copy()
        
        # Find target place
        target_place = df[df['Place_Id'] == place_id]
        if target_place.empty:
            return []
            
        target = target_place.iloc[0]
        
        # Calculate similarity score
        # Score(A, B) = w1 * match(Category) + w2 * match(City) + w3 * sim(Price) + w4 * sim(Rating)
        # Weights from implementation plan:
        w1, w2, w3, w4 = 0.40, 0.25, 0.20, 0.15
        
        max_price = df['Price'].max() if df['Price'].max() > 0 else 1
        
        def calculate_score(row):
            if row['Place_Id'] == place_id:
                return -1 # Skip itself
                
            cat_match = 1 if row['Category'] == target['Category'] else 0
            city_match = 1 if row['City'] == target['City'] else 0
            
            price_sim = 1 - abs(row['Price'] - target['Price']) / max_price
            rating_sim = 1 - abs(row['Rating'] - target['Rating']) / 5
            
            score = (w1 * cat_match) + (w2 * city_match) + (w3 * price_sim) + (w4 * rating_sim)
            return score

        df['similarity_score'] = df.apply(calculate_score, axis=1)
        
        # Sort and limit
        df_similar = df.sort_values('similarity_score', ascending=False).head(limit)
        
        results = []
        for _, row in df_similar.iterrows():
            if row['similarity_score'] >= 0:
                # Replace NaN with None for JSON compliance
                data = row.drop('similarity_score').where(pd.notnull(row), None).to_dict()
                results.append(PlaceResponse(**data))
                
        return results

recommendation_service = RecommendationService()
