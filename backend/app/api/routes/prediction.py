from fastapi import APIRouter, HTTPException
from app.schemas.prediction import PredictionRequest, PredictionResponse, HealthCheck
from app.services import preprocessing, inference
from app.utils.logging_config import setup_logging

router = APIRouter()
logger = setup_logging()

@router.get("/health", response_model=HealthCheck, tags=["Health"])
def health_check():
    """Checks if the API is running."""
    return {"status": "ok"}

@router.post("/predict", response_model=PredictionResponse, tags=["Prediction"])
def predict_price(request: PredictionRequest):
    """Predicts the house price based on input features."""
    try:
        logger.info(f"Received prediction request: {request.model_dump_json()}")
        
        df = preprocessing.create_dataframe(request)
        
        predicted_price = inference.predict(df)
        logger.info(f"Prediction successful: {predicted_price}")
        
        return PredictionResponse(predicted_price=predicted_price)
    except RuntimeError as e:
        logger.error(f"Runtime error during prediction: {e}")
        raise HTTPException(status_code=500, detail=f"Model or resources not loaded: {e}")
    except Exception as e:
        logger.error(f"An unexpected error occurred during prediction: {e}")
        raise HTTPException(status_code=500, detail=f"An unexpected error occurred: {e}")