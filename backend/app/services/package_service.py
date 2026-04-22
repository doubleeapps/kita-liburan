from typing import List, Optional
from app.data.store import store
from app.models.package import PackageResponse
from app.models.place import PlaceResponse

class PackageService:
    @staticmethod
    def get_all_packages(city: Optional[str] = None) -> List[PackageResponse]:
        df_packages = store.packages
        df_places = store.places

        if city:
            df_packages = df_packages[df_packages['City'].str.lower() == city.lower()]

        results = []
        for _, row in df_packages.iterrows():
            package_places = []
            total_price = 0
            
            # Columns Place_Tourism1 to Place_Tourism5
            for i in range(1, 6):
                col_name = f'Place_Tourism{i}'
                place_name = row[col_name]
                
                if pd.notna(place_name) and place_name:
                    # Find place by name
                    place_row = df_places[df_places['Place_Name'] == place_name]
                    if not place_row.empty:
                        # Replace NaN with None for JSON compliance
                        place_data = place_row.iloc[0].where(pd.notnull(place_row.iloc[0]), None).to_dict()
                        package_places.append(PlaceResponse(**place_data))
                        total_price += place_data.get('Price', 0)

            results.append(PackageResponse(
                id=row['Package'],
                city=row['City'],
                places=package_places,
                total_price=total_price
            ))

        return results

import pandas as pd # Need pandas for pd.notna
package_service = PackageService()
