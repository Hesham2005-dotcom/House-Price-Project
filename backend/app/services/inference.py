import joblib
import pandas as pd
from pathlib import Path

_model = None
MODEL_PATH = Path(__file__).parent.parent.parent / "models/house_price.pkl"

def load_model():
    """Loads the model from the file path."""
    global _model
    _model = joblib.load(MODEL_PATH)

def predict(data: pd.DataFrame) -> float:
    """Makes a prediction using the loaded model."""
    if _model is None:
        raise RuntimeError("Model is not loaded. Call load_model() at startup.")
    
    prediction = _model.predict(data)
    return float(prediction[0])