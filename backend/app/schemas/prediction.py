from pydantic import BaseModel, Field
from typing import Literal

class PredictionRequest(BaseModel):
    location: str = Field(..., description="Location of the property")
    carpet_area_sqft: float = Field(..., description="Carpet area in square feet")
    floor_num: int = Field(..., description="Floor number of the property")
    bathroom: int = Field(..., description="Number of bathrooms")
    balcony: int = Field(..., description="Number of balconies")
    furnishing: Literal["Furnished", "Semi-Furnished", "Unfurnished"] = Field(..., description="Furnishing status")
    transaction: Literal["New Property", "Resale"] = Field(..., description="Transaction type")
    ownership: str = Field(..., description="Type of ownership, e.g. 'Freehold'")
    facing: str = Field(..., description="Facing direction, e.g. 'East'")

class PredictionResponse(BaseModel):
    predicted_price: float = Field(..., description="Predicted price of the property")

class HealthCheck(BaseModel):
    status: str = Field(default="ok")
