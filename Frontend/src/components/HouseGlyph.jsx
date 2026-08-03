export default function HouseGlyph({ traced = true }) {
  return (
    <svg
      className={"house-glyph" + (traced ? " traced" : "")}
      viewBox="0 0 400 300"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <polyline points="40,170 200,60 360,170" />
      <rect x="70" y="170" width="260" height="110" />
      <line x1="70" y1="170" x2="70" y2="280" />
      <line x1="330" y1="170" x2="330" y2="280" />
      <rect x="175" y="205" width="50" height="75" />
      <rect x="105" y="200" width="40" height="40" />
      <line x1="125" y1="200" x2="125" y2="240" />
      <line x1="105" y1="220" x2="145" y2="220" />
      <rect x="255" y="200" width="40" height="40" />
      <line x1="275" y1="200" x2="275" y2="240" />
      <line x1="255" y1="220" x2="295" y2="220" />
      <line x1="40" y1="292" x2="360" y2="292" className="dim-line" />
      <line x1="40" y1="286" x2="40" y2="298" className="dim-tick" />
      <line x1="360" y1="286" x2="360" y2="298" className="dim-tick" />
      <text x="200" y="290" textAnchor="middle" className="dim-text">
        FRONT ELEVATION
      </text>
    </svg>
  );
}
