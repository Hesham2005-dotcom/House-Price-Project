import { Outlet, Link } from "react-router";

export default function MainLayout() {
  return (
    <div className="plotline">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <circle
                cx="12"
                cy="12"
                r="9"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <line
                x1="12"
                y1="1"
                x2="12"
                y2="23"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <line
                x1="1"
                y1="12"
                x2="23"
                y2="12"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
          </span>
          <span className="brand-word">PLOTLINE</span>
        </Link>
        <span className="brand-tag">Automated Property Valuation</span>
      </header>

      <Outlet />
    </div>
  );
}
