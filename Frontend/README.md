# Plotline — House Price Predictor (Frontend)

A React + Vite frontend for the FastAPI backend at
[Hesham2005-dotcom/House-Price-Project](https://github.com/Hesham2005-dotcom/House-Price-Project).

Blueprint/architectural-survey themed UI: fill in a property intake form,
every field is validated client-side, then the app calls the backend's
`/predict` endpoint via axios and routes (react-router-dom) to a result page
styled like a valuation report.

## Project structure

```
src/
  api/predictionApi.js     axios client + fetchPricePrediction()/checkApiHealth()
  utils/validate.js        field validation rules + option lists (mirrors backend schema)
  utils/locations.json     copy of backend/models/locations.json
  components/
    PredictionForm.jsx     the intake form (validation, submit, error states)
    HouseGlyph.jsx          decorative SVG line-art house
  layouts/MainLayout.jsx    header + <Outlet/> shared across routes
  pages/
    FormPage.jsx            "/" — renders PredictionForm
    ResultPage.jsx          "/result" — reads the API response from router state
  App.jsx                   react-router-dom route definitions
  main.jsx / index.css      entry point + theme
```

## Requirements

- Node.js `^20.19.0` or `>=22.12.0` (required by Vite 8)
- Uses the unified `react-router` package (v8), not `react-router-dom` —
  as of React Router v7/v8 the two merged and `react-router-dom` no longer
  receives patched releases. This also means React `>=19.2.7` is required
  (react-router v8's peer dependency).

## Running it against the real backend

1. **Start the backend** (from the `House-Price-Project` repo):
   ```
   cd backend
   pip install -r requirements.txt
   uvicorn app.main:app --reload
   ```
   This serves the API at `http://127.0.0.1:8000` with `/health` and
   `/predict`. Its default CORS setting (`ALLOWED_ORIGINS=http://localhost:5173`)
   already matches Vite's default dev port, so no backend config changes are
   needed for local development.

2. **Configure this frontend:**
   ```
   cp .env.example .env
   ```
   Edit `.env` if your backend runs somewhere other than
   `http://127.0.0.1:8000`.

3. **Install and run:**
   ```
   npm install
   npm run dev
   ```
   Open the printed local URL (typically `http://localhost:5173`).

## Request / response contract

This matches `backend/app/schemas/prediction.py` exactly:

**POST `/predict`**
```jsonc
{
  "location": "thane",              // any value from backend/models/locations.json, else backend treats it as "other"
  "carpet_area_sqft": 850,
  "floor_num": 4,
  "bathroom": 2,
  "balcony": 1,
  "furnishing": "Semi-Furnished",    // "Furnished" | "Semi-Furnished" | "Unfurnished"
  "transaction": "Resale",           // "New Property" | "Resale"
  "ownership": "Freehold",           // "Freehold" | "Leasehold" | "Co-operative Society" | "Power Of Attorney"
  "facing": "East"                   // "East" | "North" | "North - East" | "North - West" | "South" | "South - East" | "South - West" | "West"
}
```

**Response**
```json
{ "predicted_price": 4523000.0 }
```

The backend returns a single point estimate (no range or confidence score),
so the result page displays it as-is, formatted as INR, alongside a summary
of what was submitted.

## Error handling

`PredictionForm.jsx` distinguishes three axios failure modes:
- `err.response` — backend responded with an error status (e.g. 422 validation
  error, 500 model error). Shows the backend's `detail` message when present.
- `err.request` — no response received (backend not running / wrong URL).
- anything else — unexpected client-side error.

## Notes

- If you change the backend's schema, update `src/utils/validate.js` (option
  lists + validation rules) and the JSDoc contract comment in
  `src/api/predictionApi.js` to match.
- `src/utils/locations.json` is a static copy of the backend's location list
  for populating the dropdown; keep it in sync if the backend's list changes.
