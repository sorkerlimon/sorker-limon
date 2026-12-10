import { CoverShell } from "./frame";

const nodes = [
  { x: 36, label: "Commit" },
  { x: 156, label: "Scan" },
  { x: 276, label: "Policy" },
  { x: 396, label: "Agent" },
  { x: 516, label: "Ship" },
];

export function PipelineCover() {
  return (
    <CoverShell kicker="Pipeline">
      <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
        <path d="M84 188 H556" stroke="#f09988" strokeOpacity="0.85" strokeWidth="2" />
        {nodes.map((node) => (
          <g key={node.label}>
            <rect
              x={node.x}
              y="148"
              width="92"
              height="80"
              rx="8"
              fill={node.label === "Agent" ? "#cf4632" : "#101a2b"}
              stroke={node.label === "Agent" ? "#f09988" : "rgba(244,240,232,0.28)"}
            />
            <text
              x={node.x + 46}
              y="193"
              textAnchor="middle"
              fill="#f4f0e8"
              fontFamily="ui-monospace, monospace"
              fontSize="13"
            >
              {node.label}
            </text>
          </g>
        ))}
        <rect x="156" y="248" width="150" height="36" rx="6" fill="#101a2b" stroke="#f09988" />
        <text x="231" y="271" textAnchor="middle" fill="#f09988" fontFamily="ui-monospace, monospace" fontSize="12">
          finding · held
        </text>
        <circle cx="516" cy="118" r="6" fill="#3ddc84" />
        <text x="530" y="122" fill="#f4f0e8" fontFamily="ui-monospace, monospace" fontSize="11">
          gate open
        </text>
      </svg>
    </CoverShell>
  );
}
