import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router";
import HouseGlyph from "../components/HouseGlyph";

function formatINR(n) {
  if (typeof n !== "number" || Number.isNaN(n)) return "—";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

function labelizeLocation(loc) {
  if (!loc) return "";
  if (loc === "other") return "Other";
  return loc
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [traced, setTraced] = useState(false);

  const result = location.state?.result;
  const form = location.state?.form;

  useEffect(() => {
    // Guard against someone landing here directly (refresh, bookmark, etc.)
    // without having gone through the form.
    if (!result) {
      navigate("/", { replace: true });
      return;
    }
    const t = window.setTimeout(() => setTraced(true), 150);
    return () => window.clearTimeout(t);
  }, [result, navigate]);

  if (!result) return null;

  const price = result.predicted_price;

  return (
    <main className="stage result-stage">
      <section className="result-card">
        <div className="corner corner-tl" />
        <div className="corner corner-tr" />
        <div className="corner corner-bl" />
        <div className="corner corner-br" />

        <p className="eyebrow">Survey complete — Rev. 01</p>
        <h2>Estimated market value</h2>

        <div className="result-visual">
          <HouseGlyph traced={traced} />
          <div className={"stamp" + (traced ? " show" : "")}>APPRAISED</div>
        </div>

        <p className="price">{formatINR(price)}</p>
        <p className="range">Single-point estimate from the prediction model</p>

        <div className="summary-specs">
          <div>
            <span className="spec-label">City</span>
            <span className="spec-value">{labelizeLocation(form?.location)}</span>
          </div>
          <div>
            <span className="spec-label">Carpet area</span>
            <span className="spec-value">{form?.carpet_area_sqft} sqft</span>
          </div>
          <div>
            <span className="spec-label">Floor</span>
            <span className="spec-value">{form?.floor_num}</span>
          </div>
          <div>
            <span className="spec-label">Bath / Balcony</span>
            <span className="spec-value">
              {form?.bathroom} / {form?.balcony}
            </span>
          </div>
          <div>
            <span className="spec-label">Furnishing</span>
            <span className="spec-value">{form?.furnishing}</span>
          </div>
          <div>
            <span className="spec-label">Transaction</span>
            <span className="spec-value">{form?.transaction}</span>
          </div>
          <div>
            <span className="spec-label">Ownership</span>
            <span className="spec-value">{form?.ownership}</span>
          </div>
          <div>
            <span className="spec-label">Facing</span>
            <span className="spec-value">{form?.facing}</span>
          </div>
        </div>

        <Link to="/" className="stamp-btn ghost" style={{ display: "block", textAlign: "center", textDecoration: "none" }}>
          Start a new estimate
        </Link>
      </section>
    </main>
  );
}
