import { CoverShell } from "./frame";

const nodes = [
  { x: 320, y: 86, label: "edge" },
  { x: 470, y: 168, label: "api" },
  { x: 412, y: 286, label: "data" },
  { x: 228, y: 286, label: "jobs" },
  { x: 170, y: 168, label: "mesh" },
];

export function ClusterCover() {
  return (
    <CoverShell kicker="Cluster">
      <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
        {nodes.map((node) => (
          <line
            key={node.label}
            x1="320"
            y1="188"
            x2={node.x}
            y2={node.y}
            stroke={node.label === "data" ? "#f09988" : "rgba(244,240,232,0.28)"}
            strokeDasharray={node.label === "api" ? "0" : "5 6"}
            strokeWidth={node.label === "api" ? 2.5 : 1.5}
          />
        ))}
        <circle cx="320" cy="188" r="46" fill="#cf4632" />
        <text x="320" y="193" textAnchor="middle" fill="#fff" fontFamily="ui-monospace, monospace" fontSize="12">
          SPIFFE
        </text>
        {nodes.map((node) => (
          <g key={node.label}>
            <circle cx={node.x} cy={node.y} r="28" fill="#101a2b" stroke="rgba(244,240,232,0.4)" />
            <text
              x={node.x}
              y={node.y + 4}
              textAnchor="middle"
              fill="#f4f0e8"
              fontFamily="ui-monospace, monospace"
              fontSize="11"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </CoverShell>
  );
}
