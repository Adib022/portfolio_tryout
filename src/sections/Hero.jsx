import { ArrowIcon } from "../components/ArrowIcon";
import { Link } from "react-router-dom";
import { site } from "../data/site";

// Decorative projection of the converging–diverging nozzle profile.
const stations = Array.from({ length: 81 }, (_, i) => {
  const t = i / 80;
  const r =
    t < 0.35
      ? 24 + 30 * (1 + Math.cos((Math.PI * t) / 0.35))
      : 24 + (120 * (1 - Math.cos((Math.PI * (t - 0.35)) / 0.65))) / 2;
  return { x: 103 + t * 389, r };
});
function Nozzle() {
  return (
    <svg viewBox="0 0 640 460" aria-hidden="true">
      <defs>
        <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#92dfe5" opacity=".23" />
        </pattern>
        <linearGradient id="mesh">
          <stop stopColor="#5baddd" />
          <stop offset=".47" stopColor="#cbfffa" />
          <stop offset="1" stopColor="#40e7be" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
      <g fill="none" transform="rotate(-20 320 230) translate(0 245)">
        <path d="M15 0H630" stroke="#fff" opacity=".6" strokeDasharray="8 6" />
        {stations.map(({ x, r }, i) => (
          <ellipse
            key={i}
            cx={x}
            rx={r * 0.48}
            ry={r}
            stroke={i === 80 ? "#acfff2" : "#57dad2"}
            opacity={i % 8 ? 0.28 : 1}
            strokeWidth={i % 8 ? 1 : 1.6}
          />
        ))}
        {Array.from({ length: 52 }, (_, i) => {
          const a = (i * Math.PI) / 26;
          return (
            <polyline
              key={i}
              stroke="url(#mesh)"
              opacity={Math.cos(a) < 0 ? 0.32 : 0.9}
              points={stations
                .map(({ x, r }) =>
                  [x + 0.48 * r * Math.cos(a), r * Math.sin(a)].join(","),
                )
                .join(" ")}
            />
          );
        })}
        <circle cx="239" r="5" fill="#fff" />
        <path d="M239 0V-110l-30 -30h-77" stroke="#ddd" />
      </g>
      <text x="96" y="136" fill="#cefefa" fontSize="14" fontFamily="monospace">
        Ø 28.77 mm
      </text>
    </svg>
  );
}
export function Hero() {
  return (
    <section className="frame intro" aria-label="Introduction">
      <div>
        <p className="eyebrow">Mechanical engineering · BUET</p>
        <h1 aria-label={site.name}>
          {site.firstName}
          <br />
          {site.lastName}
          <span>.</span>
        </h1>
        <p className="summary">
          I’m a mechanical engineering student in Dhaka. I build autonomous
          drones, simulate supersonic flow and write about the places I visit.
        </p>
        <div className="actions">
          <Link to="/#work">
            View projects <ArrowIcon dir="s" />
          </Link>
          <Link to="#contact">
            Get in touch <ArrowIcon />
          </Link>
        </div>
      </div>
      <Link className="drawing" to="/work/cd-nozzle-cfd">
        <Nozzle />
        <span className="eyebrow">
          Fig. 01 &nbsp; / &nbsp; Supersonic nozzle <ArrowIcon />
        </span>
      </Link>
    </section>
  );
}
