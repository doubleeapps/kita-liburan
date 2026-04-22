import os
from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    APP_NAME: str = "Kita Liburan API"
    DEBUG: bool = True
    ALLOWED_ORIGINS: List[str] = ["*"]
    
    # Data Paths
    DATA_DIR: str = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data")
    TOURISM_WITH_ID_PATH: str = os.path.join(DATA_DIR, "tourism_with_id.csv")
    TOURISM_RATING_PATH: str = os.path.join(DATA_DIR, "tourism_rating.csv")
    USER_PATH: str = os.path.join(DATA_DIR, "user.csv")
    PACKAGE_TOURISM_PATH: str = os.path.join(DATA_DIR, "package_tourism.csv")

    class Config:
        env_file = ".env"

settings = Settings()
