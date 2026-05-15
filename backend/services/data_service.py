import os
import pandas as pd
import numpy as np
from utils.helpers import clean_rate, clean_cost

_instance = None


class DataService:
    """Singleton data service — loads and cleans the Zomato CSV once."""

    def __init__(self):
        base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        csv_path = os.path.join(base_dir, 'dataset', 'zomato.csv')
        self.df = self._load_and_clean(csv_path)

    def _load_and_clean(self, path: str) -> pd.DataFrame:
        df = pd.read_csv(path)

        # Normalize column names
        df.columns = df.columns.str.strip()

        # Clean rating
        df['rate'] = df['rate'].astype(str).apply(clean_rate)

        # Clean cost
        cost_col = 'approx_cost(for two people)'
        if cost_col in df.columns:
            df['cost'] = df[cost_col].astype(str).apply(clean_cost)
        else:
            df['cost'] = None

        # Normalize type column
        type_col = 'listed_in(type)'
        if type_col in df.columns:
            df['type'] = df[type_col].str.strip()
        else:
            df['type'] = 'Unknown'

        # Normalize votes
        df['votes'] = pd.to_numeric(df['votes'], errors='coerce').fillna(0).astype(int)

        # Normalize online_order / book_table
        df['online_order'] = df['online_order'].astype(str).str.strip().str.capitalize()
        df['book_table'] = df['book_table'].astype(str).str.strip().str.capitalize()

        # Location
        if 'location' in df.columns:
            df['location'] = df['location'].str.strip()
        else:
            df['location'] = 'Unknown'

        # Name
        df['name'] = df['name'].str.strip()

        return df

    def get_df(self) -> pd.DataFrame:
        return self.df.copy()


def get_data_service() -> DataService:
    global _instance
    if _instance is None:
        _instance = DataService()
    return _instance
