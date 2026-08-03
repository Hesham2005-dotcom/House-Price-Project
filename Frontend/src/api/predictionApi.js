import axios from "axios";

// Points at the FastAPI backend from:
// https://github.com/Hesham2005-dotcom/House-Price-Project
// Default matches running the backend locally with:
//   uvicorn app.main:app --reload   (from backend/, default port 8000)
// Override via .env -> VITE_API_BASE_URL.
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Requests a price estimate from the FastAPI backend.
 *
 * Request body — mirrors backend/app/schemas/prediction.py PredictionRequest:
 * {
 *   location: string,              // one of backend/models/locations.json (else backend falls back to "other")
 *   carpet_area_sqft: number,
 *   floor_num: number,
 *   bathroom: number,
 *   balcony: number,
 *   furnishing: "Furnished" | "Semi-Furnished" | "Unfurnished",
 *   transaction: "New Property" | "Resale",
 *   ownership: string,             // e.g. "Freehold", "Leasehold", "Co-operative Society", "Power Of Attorney"
 *   facing: string                 // e.g. "East", "North - East", ...
 * }
 *
 * Response body — PredictionResponse:
 * { predicted_price: number }
 */
export async function fetchPricePrediction(payload) {
  const response = await apiClient.post("/predict", payload);
  return response.data;
}

/** Hits the backend's /health endpoint. Useful for a connectivity check. */
export async function checkApiHealth() {
  const response = await apiClient.get("/health");
  return response.data;
}
