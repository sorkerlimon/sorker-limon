import { CoverShell } from "./frame";

const cells = [
  { x: 168, y: 78, hot: false },
  { x: 248, y: 78, hot: true },
  { x: 328, y: 78, hot: false },
  { x: 168, y: 158, hot: false },
  { x: 248, y: 158, hot: false },
  { x: 328, y: 158, hot: false },
  { x: 168, y: 238, hot: false },
  { x: 248, y: 238, hot: false },
  { x: 328, y: 238, hot: false },
];

export function PostureCover() {
  return (
    <CoverShell kicker="Posture">
      <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
        <path
          d="M92 78 L92 230 C92 286 150 312 196 312 C242 312 300 286 300 230 L300 78 L196 108 Z"
          fill="#101a2b"
          stroke="#f09988"
          strokeWidth="2"
          transform="translate(0, 8)"
        />
        <path d="M118 168 h156" stroke="#f09988" strokeOpacity="0.45" />
        <text x="196" y="200" textAnchor="middle" fill="#f4f0e8" fontFamily="ui-monospace, monospace" fontSize="13">
          baseline
        </text>
        {cells.map((cell) => (
          <rect
            key={`${cell.x}-${cell.y}`}
            x={cell.x + 150}
            y={cell.y}
            width="68"
            height="68"
            rx="6"
            fill={cell.hot ? "#cf4632" : "#101a2b"}
            stroke={cell.hot ? "#f09988" : "rgba(244,240,232,0.22)"}
          />
        ))}
        <text x="452" y="122" textAnchor="middle" fill="#fff" fontFamily="ui-monospace, monospace" fontSize="11">
          public
        </text>
      </svg>
    </CoverShell>
  );
}
