import pandas as pd
import json
from pathlib import Path
from app.schemas.prediction import PredictionRequest

LOCATIONS_PATH = Path(__file__).parent.parent.parent / "models/locations.json"
_locations = None

def load_locations():
    """Loads the unique locations from the JSON file."""
    global _locations
    with open(LOCATIONS_PATH, "r") as f:
        _locations = json.load(f)

def create_dataframe(request: PredictionRequest) -> pd.DataFrame:
    """Creates a one-row DataFrame from the prediction request."""
    if _locations is None:
        raise RuntimeError("Locations not loaded. Call load_locations() at startup.")

    location_grouped = request.location if request.location in _locations else "other"

    data = {
        "carpet_area_sqft": [request.carpet_area_sqft],
        "floor_num": [request.floor_num],
        "Bathroom": [request.bathroom],
        "Balcony": [request.balcony],
        "location_grouped": [location_grouped],
        "Furnishing": [request.furnishing],
        "Transaction": [request.transaction],
        "Ownership": [request.ownership],
        "facing": [request.facing],
    }
    
    column_order = list(data.keys())
    df = pd.DataFrame(data)
    return df[column_order]