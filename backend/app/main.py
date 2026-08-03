from fastapi import FastAPI
from contextlib import asynccontextmanager
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import prediction as prediction_router
from app.services import inference, preprocessing
from app.core.config import settings
from app.utils.logging_config import setup_logging

logger = setup_logging()

@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Context manager for FastAPI app. It will run on startup and shutdown.
    """
    logger.info("Starting up...")
    inference.load_model()
    logger.info("ML model loaded.")
    preprocessing.load_locations()
    logger.info("Locations data loaded.")
    yield
    logger.info("Shutting down...")

app = FastAPI(
    title="House Price Prediction API",
    description="An API to predict house prices based on features.",
    version="1.0.0",
    lifespan=lifespan
)

origins = [origin.strip() for origin in settings.ALLOWED_ORIGINS.split(",")]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(prediction_router.router)