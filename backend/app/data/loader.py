import pandas as pd
import os
from app.config import settings

def load_csv_data():
    """
    Loads all CSV files into Pandas DataFrames.
    """
    data = {}
    
    # Load tourism_with_id.csv
    if os.path.exists(settings.TOURISM_WITH_ID_PATH):
        df_places = pd.read_csv(settings.TOURISM_WITH_ID_PATH)
        # Drop empty columns if they exist
        df_places = df_places.loc[:, ~df_places.columns.str.contains('^Unnamed')]
        data['places'] = df_places
    
    # Load tourism_rating.csv
    if os.path.exists(settings.TOURISM_RATING_PATH):
        data['ratings'] = pd.read_csv(settings.TOURISM_RATING_PATH)
        
    # Load user.csv
    if os.path.exists(settings.USER_PATH):
        data['users'] = pd.read_csv(settings.USER_PATH)
        
    # Load package_tourism.csv
    if os.path.exists(settings.PACKAGE_TOURISM_PATH):
        data['packages'] = pd.read_csv(settings.PACKAGE_TOURISM_PATH)
        
    return data
