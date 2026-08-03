# House Price Prediction

This is a machine learning project for predicting house prices based on various features like location, area, number of floors, and other amenities. It provides a FastAPI backend for inference and model serving.

## Features

- **FastAPI Backend**: Serves predictions via a high-performance RESTful API.
- **Machine Learning**: Uses a trained predictive model (using scikit-learn).
- **Data Preprocessing**: Features automatic data scaling, encoding, and preprocessing for inference.
- **Validation**: Enforces strict input schema validation utilizing Pydantic.

## Project Structure

- `backend/`: Contains the FastAPI application, routing, config, schemas, services, and tests.
- `backend/models/`: Houses the pre-trained Machine Learning model (`.pkl`) and necessary metadata (`.json`).
- `data/`: Contains the dataset used for training (excluded from Git).
- `notebooks/`: Contains the Jupyter notebooks for EDA and model training.

## Getting Started

### Prerequisites

- Python 3.11 or 3.12 (or a Conda environment)
- `pip` for installing packages

### Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YourUsername/House_price_project.git
   cd House_price_project/backend
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the API server:**
   ```bash
   uvicorn app.main:app --reload
   ```

4. **Testing the API:**
   Navigate to `http://127.0.0.1:8000/docs` to access the interactive Swagger UI and test the `/predict` and `/health` endpoints.

## Team

This project was implemented by:
- **Hesham Adel Awad**
- **Omar yasser Ashry**
