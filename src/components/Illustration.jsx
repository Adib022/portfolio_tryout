// Line drawings echo the wireframe in the introduction.
function Drone() {
  return (
    <g transform="translate(60 48) rotate(-12) scale(1 .78)">
      {[-1, 1].map((x) =>
        [-1, 1].map((y) => (
          <g key={x + ":" + y} transform={"scale(" + x + " " + y + ")"}>
            <path d="M7 2L34 24M3 6L31 27M32 25v-7h5v7z" />
            <ellipse cx="34" cy="18" rx="18" ry="7" fill="#10232f" />
            <path d="M19 15l30 6M34 15v6" />
          </g>
        )),
      )}
      <path d="M-14 0l5-10H9l5 10-5 10H-9z" fill="#10232f" />
      <rect x="-6" y="4" width="12" height="10" rx="3" fill="#10232f" />
      <circle cy="9" r="2.8" />
      <path d="M-9 -3H9M-6 -6H6" />
    </g>
  );
}
function Atom() {
  return (
    <g transform="translate(60 45) rotate(-18)">
      {[0, 60, 120].map((deg) => (
        <g key={deg} transform={"rotate(" + deg + ")"}>
          <ellipse rx="44" ry="16" />
          <circle cx="44" r="3.5" fill="currentColor" />
        </g>
      ))}
      <circle r="6" fill="currentColor" />
    </g>
  );
}
function Globe() {
  return (
    <g transform="translate(60 45) rotate(22)">
      <circle r="35" />
      {[12, 24, 31].map((rx) => (
        <ellipse key={rx} rx={rx} ry="35" />
      ))}
      <path d="M0 -35V35M-35 0H35M-31 -16H31M-31 16H31M-21 28H21M-21 -28H21" />
      <ellipse rx="54" ry="10" transform="rotate(-43)" strokeDasharray="3 3" />
      <circle cx="35" cy="-35" r="4" fill="currentColor" />
    </g>
  );
}
function Mesh() {
  const lines = Array.from({ length: 15 }, (_, i) => i - 7);
  function project(x, y) {
    const height = 19 * Math.sin(x * 0.42) * Math.cos(y * 0.38);
    return [60 + 3.8 * (x - y), 45 + 1.85 * (x + y) - height].join(",");
  }
  return lines.map((i) => (
    <g key={i}>
      <polyline points={lines.map((j) => project(i, j)).join(" ")} />
      <polyline points={lines.map((j) => project(j, i)).join(" ")} />
    </g>
  ));
}
function German() {
  return (
    <g fill="none" strokeWidth="14">
      <path d="M24 31H96" stroke="#010406" />
      <path d="M24 45H96" stroke="#ee5550" />
      <path d="M24 59H96" stroke="#fdd46c" />
    </g>
  );
}
const drawings = {
  drone: Drone,
  atom: Atom,
  mesh: Mesh,
  globe: Globe,
  german: German,
};
export function Illustration({ art }) {
  const Drawing = drawings[art];
  return Drawing ? (
    <svg
      viewBox="0 0 120 90"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={art === "mesh" ? 0.85 : 1.45}
      className="w-full"
    >
      <Drawing />
    </svg>
  ) : null;
}

export function Medal() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      width="44"
      className="shrink-0 text-signal"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    >
      <path d="M15 28L9 44l8-4 4 6 4-13M33 28l6 16-8-4-4 6-4-13" />
      <circle cx="24" cy="18" r="15" fill="#164044" />
      <path d="M17 18l5 5 9-10" strokeWidth="2.6" />
    </svg>
  );
}

const marks = {
  SOLIDWORKS: (
    <g stroke="#ff8b83" strokeWidth="1.8" fill="none" strokeLinejoin="round">
      <path d="M12 1 22 6.5v11L12 23 2 17.5v-11zM2 6.5 12 12 22 6.5M12 12v11M7 4l10 5.5v5" />
    </g>
  ),
  "ANSYS Fluent": (
    <path fill="#ffbf33" d="M1 21 9 3h6l8 18h-5l-6-14-6 14zm8 0 2-5h3l2 5z" />
  ),
  MATLAB: (
    <>
      <path fill="#5cc5fb" d="m0 15 8-5 6-6-4 15z" />
      <path fill="#f47c45" d="M8 10 15 1l3 2 6 17-7-4-7 6z" />
      <path fill="#ffcd56" d="M8 10 15 1l-2 11-3 10z" />
    </>
  ),
  Python: (
    <>
      {["#62b0eb", "#ffda54"].map((color, i) => (
        <g key={color} transform={i ? "rotate(180 12 12)" : undefined}>
          <path
            fill={color}
            d="M6 6V4Q6 1 12 1T18 4V9Q18 11.5 15 11.5H9Q5 11.5 5 16V18Q1 18 1 12T5 7H12V6Z"
          />
          <circle cx="9" cy="4" r="1" fill="#0a1016" />
        </g>
      ))}
    </>
  ),
  C: (
    <>
      <path fill="#729ef6" d="m12 0 11 6v12l-11 6-11-6V6z" />
      <path
        stroke="white"
        fill="none"
        strokeWidth="3"
        d="M17 9a5.6 5.6 0 1 0 0 6"
      />
    </>
  ),
};
export function ToolIcon({ name }) {
  return (
    marks[name] && (
      <svg viewBox="0 0 24 24" width="22" aria-hidden="true">
        {marks[name]}
      </svg>
    )
  );
}
