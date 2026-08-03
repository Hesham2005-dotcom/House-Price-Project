import { useState } from "react";
import { useNavigate } from "react-router";
import { fetchPricePrediction } from "../api/predictionApi";
import {
  validate,
  initialForm,
  LOCATIONS,
  FURNISHING_OPTIONS,
  TRANSACTION_OPTIONS,
  OWNERSHIP_OPTIONS,
  FACING_OPTIONS,
} from "../utils/validate";
import HouseGlyph from "./HouseGlyph";

function labelizeLocation(loc) {
  if (loc === "other") return "Other";
  return loc
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function PredictionForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleChange = (field, value) => {
    const nextForm = { ...form, [field]: value };
    setForm(nextForm);
    setErrors((prev) => {
      const next = { ...prev };
      const revalidated = validate(nextForm);
      if (revalidated[field]) next[field] = revalidated[field];
      else delete next[field];
      return next;
    });
  };

  const handleBlur = (field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    const currentErrors = validate(form);
    setErrors((prev) => ({ ...prev, [field]: currentErrors[field] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");

    const allErrors = validate(form);
    setErrors(allErrors);
    setTouched({
      location: true,
      carpet_area_sqft: true,
      floor_num: true,
      bathroom: true,
      balcony: true,
      furnishing: true,
      transaction: true,
      ownership: true,
      facing: true,
    });

    if (Object.keys(allErrors).length > 0) {
      const firstField = Object.keys(allErrors)[0];
      const el = document.querySelector(`[data-field="${firstField}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // Matches backend/app/schemas/prediction.py PredictionRequest exactly.
    const payload = {
      location: form.location,
      carpet_area_sqft: Number(form.carpet_area_sqft),
      floor_num: Number(form.floor_num),
      bathroom: Number(form.bathroom),
      balcony: Number(form.balcony),
      furnishing: form.furnishing,
      transaction: form.transaction,
      ownership: form.ownership,
      facing: form.facing,
    };

    setSubmitting(true);
    try {
      const result = await fetchPricePrediction(payload);
      navigate("/result", { state: { result, form: payload } });
    } catch (err) {
      if (err.response) {
        const detail = err.response.data?.detail;
        setApiError(
          typeof detail === "string"
            ? detail
            : `The prediction service returned an error (${err.response.status}). Please check your inputs and try again.`
        );
      } else if (err.request) {
        setApiError(
          "Couldn't reach the prediction service. Make sure the FastAPI backend is running and VITE_API_BASE_URL is set correctly."
        );
      } else {
        setApiError("Something went wrong while requesting the estimate.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const errorCount = Object.keys(errors).filter((k) => errors[k]).length;

  return (
    <main className="stage">
      <section className="intro">
        <p className="eyebrow">Property intake — Rev. 01</p>
        <h1>
          Draft the specs.
          <br />
          We'll survey the value.
        </h1>
        <p className="intro-copy">
          Fill in the property's dimensions and condition. Every field is
          checked before the estimate is requested — fix any flagged line
          before submitting.
        </p>
        <HouseGlyph traced={true} />
      </section>

      <section className="form-card" aria-label="Property details form">
        <div className="corner corner-tl" />
        <div className="corner corner-tr" />
        <div className="corner corner-bl" />
        <div className="corner corner-br" />

        {errorCount > 0 && (
          <div className="banner banner-error" role="alert">
            <strong>
              {errorCount} field{errorCount > 1 ? "s" : ""}
            </strong>{" "}
            need{errorCount > 1 ? "" : "s"} correction before the estimate can
            be requested.
          </div>
        )}

        {apiError && (
          <div className="banner banner-error" role="alert">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend>Location</legend>
            <div className="field" data-field="location">
              <label htmlFor="location">City</label>
              <select
                id="location"
                value={form.location}
                onChange={(e) => handleChange("location", e.target.value)}
                onBlur={() => handleBlur("location")}
                className={touched.location && errors.location ? "invalid" : ""}
              >
                <option value="">Select a city…</option>
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {labelizeLocation(loc)}
                  </option>
                ))}
              </select>
              {touched.location && errors.location && (
                <p className="error-msg">{errors.location}</p>
              )}
            </div>
          </fieldset>

          <fieldset>
            <legend>Specifications</legend>
            <div className="field-row">
              <div className="field" data-field="carpet_area_sqft">
                <label htmlFor="carpet_area_sqft">Carpet area (sqft)</label>
                <input
                  id="carpet_area_sqft"
                  type="number"
                  inputMode="decimal"
                  placeholder="e.g. 850"
                  value={form.carpet_area_sqft}
                  onChange={(e) =>
                    handleChange("carpet_area_sqft", e.target.value)
                  }
                  onBlur={() => handleBlur("carpet_area_sqft")}
                  className={
                    touched.carpet_area_sqft && errors.carpet_area_sqft
                      ? "invalid"
                      : ""
                  }
                />
                {touched.carpet_area_sqft && errors.carpet_area_sqft && (
                  <p className="error-msg">{errors.carpet_area_sqft}</p>
                )}
              </div>

              <div className="field" data-field="floor_num">
                <label htmlFor="floor_num">Floor number</label>
                <input
                  id="floor_num"
                  type="number"
                  inputMode="numeric"
                  placeholder="e.g. 4"
                  value={form.floor_num}
                  onChange={(e) => handleChange("floor_num", e.target.value)}
                  onBlur={() => handleBlur("floor_num")}
                  className={
                    touched.floor_num && errors.floor_num ? "invalid" : ""
                  }
                />
                {touched.floor_num && errors.floor_num && (
                  <p className="error-msg">{errors.floor_num}</p>
                )}
              </div>
            </div>

            <div className="field-row">
              <div className="field" data-field="bathroom">
                <label htmlFor="bathroom">Bathrooms</label>
                <input
                  id="bathroom"
                  type="number"
                  inputMode="numeric"
                  placeholder="e.g. 2"
                  value={form.bathroom}
                  onChange={(e) => handleChange("bathroom", e.target.value)}
                  onBlur={() => handleBlur("bathroom")}
                  className={
                    touched.bathroom && errors.bathroom ? "invalid" : ""
                  }
                />
                {touched.bathroom && errors.bathroom && (
                  <p className="error-msg">{errors.bathroom}</p>
                )}
              </div>

              <div className="field" data-field="balcony">
                <label htmlFor="balcony">Balconies</label>
                <input
                  id="balcony"
                  type="number"
                  inputMode="numeric"
                  placeholder="e.g. 1"
                  value={form.balcony}
                  onChange={(e) => handleChange("balcony", e.target.value)}
                  onBlur={() => handleBlur("balcony")}
                  className={touched.balcony && errors.balcony ? "invalid" : ""}
                />
                {touched.balcony && errors.balcony && (
                  <p className="error-msg">{errors.balcony}</p>
                )}
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Condition &amp; terms</legend>
            <div className="field-row">
              <div className="field" data-field="furnishing">
                <label htmlFor="furnishing">Furnishing</label>
                <select
                  id="furnishing"
                  value={form.furnishing}
                  onChange={(e) => handleChange("furnishing", e.target.value)}
                  onBlur={() => handleBlur("furnishing")}
                  className={
                    touched.furnishing && errors.furnishing ? "invalid" : ""
                  }
                >
                  <option value="">Select…</option>
                  {FURNISHING_OPTIONS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
                {touched.furnishing && errors.furnishing && (
                  <p className="error-msg">{errors.furnishing}</p>
                )}
              </div>

              <div className="field" data-field="transaction">
                <label htmlFor="transaction">Transaction type</label>
                <select
                  id="transaction"
                  value={form.transaction}
                  onChange={(e) => handleChange("transaction", e.target.value)}
                  onBlur={() => handleBlur("transaction")}
                  className={
                    touched.transaction && errors.transaction ? "invalid" : ""
                  }
                >
                  <option value="">Select…</option>
                  {TRANSACTION_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {touched.transaction && errors.transaction && (
                  <p className="error-msg">{errors.transaction}</p>
                )}
              </div>
            </div>

            <div className="field-row">
              <div className="field" data-field="ownership">
                <label htmlFor="ownership">Ownership</label>
                <select
                  id="ownership"
                  value={form.ownership}
                  onChange={(e) => handleChange("ownership", e.target.value)}
                  onBlur={() => handleBlur("ownership")}
                  className={
                    touched.ownership && errors.ownership ? "invalid" : ""
                  }
                >
                  <option value="">Select…</option>
                  {OWNERSHIP_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
                {touched.ownership && errors.ownership && (
                  <p className="error-msg">{errors.ownership}</p>
                )}
              </div>

              <div className="field" data-field="facing">
                <label htmlFor="facing">Facing</label>
                <select
                  id="facing"
                  value={form.facing}
                  onChange={(e) => handleChange("facing", e.target.value)}
                  onBlur={() => handleBlur("facing")}
                  className={touched.facing && errors.facing ? "invalid" : ""}
                >
                  <option value="">Select…</option>
                  {FACING_OPTIONS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
                {touched.facing && errors.facing && (
                  <p className="error-msg">{errors.facing}</p>
                )}
              </div>
            </div>
          </fieldset>

          <button type="submit" className="stamp-btn" disabled={submitting}>
            {submitting ? "Requesting estimate…" : "Calculate estimate"}
          </button>
        </form>
      </section>
    </main>
  );
}
