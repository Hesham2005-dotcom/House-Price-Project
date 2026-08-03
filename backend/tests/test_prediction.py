from fastapi.testclient import TestClient
from app.main import app
import pytest

# The client needs to run the lifespan events
@pytest.fixture(scope="module")
def test_client():
    with TestClient(app) as client:
        yield client

def test_health_check(test_client):
    response = test_client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_predict_happy_path(test_client):
    payload = {
        "location": "thane",
        "carpet_area_sqft": 500.0,
        "floor_num": 10,
        "bathroom": 1,
        "balcony": 2,
        "furnishing": "Semi-Furnished",
        "transaction": "Resale",
        "ownership": "Freehold",
        "facing": "East"
    }
    response = test_client.post("/predict", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "predicted_price" in data
    assert isinstance(data["predicted_price"], float)
    assert data["predicted_price"] > 0

def test_predict_invalid_input_type(test_client):
    payload = {
        "location": "thane",
        "carpet_area_sqft": "not-a-float", # Invalid type
        "floor_num": 10,
        "bathroom": 1,
        "balcony": 2,
        "furnishing": "Semi-Furnished",
        "transaction": "Resale",
        "ownership": "Freehold",
        "facing": "East"
    }
    response = test_client.post("/predict", json=payload)
    assert response.status_code == 422 # Unprocessable Entity

def test_predict_invalid_category(test_client):
    payload = {
        "location": "thane", "carpet_area_sqft": 500.0, "floor_num": 10, "bathroom": 1,
        "balcony": 2, "furnishing": "Super-Duper-Furnished", "transaction": "Resale",
        "ownership": "Freehold", "facing": "East"
    }
    response = test_client.post("/predict", json=payload)
    assert response.status_code == 422