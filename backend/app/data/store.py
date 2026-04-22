from typing import Dict, Any
import pandas as pd
from app.data.loader import load_csv_data

class DataStore:
    _instance = None
    _data: Dict[str, pd.DataFrame] = {}

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(DataStore, cls).__new__(cls)
            cls._instance.initialize()
        return cls._instance

    def initialize(self):
        print("Initializing DataStore...")
        self._data = load_csv_data()
        print(f"DataStore initialized with: {list(self._data.keys())}")

    @property
    def places(self) -> pd.DataFrame:
        return self._data.get('places', pd.DataFrame())

    @property
    def ratings(self) -> pd.DataFrame:
        return self._data.get('ratings', pd.DataFrame())

    @property
    def users(self) -> pd.DataFrame:
        return self._data.get('users', pd.DataFrame())

    @property
    def packages(self) -> pd.DataFrame:
        return self._data.get('packages', pd.DataFrame())

    def reload(self):
        self.initialize()

# Global instance
store = DataStore()
