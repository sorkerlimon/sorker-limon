import { CoverShell } from "./frame";

const lines = [
  "00:01  page      checkout-api  SEV-2",
  "00:02  deploy    web@1.18.4    6m ago",
  "00:03  error     timeout upstream payments",
  "00:04  runbook   step 2 · rollback flag",
  "00:06  draft     status ready for a person",
];

export function IncidentCover() {
  return (
    <CoverShell kicker="On-call">
      <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
        <rect x="48" y="64" width="392" height="240" rx="10" fill="#101a2b" stroke="rgba(244,240,232,0.2)" />
        <circle cx="72" cy="86" r="4" fill="#cf4632" />
        <circle cx="86" cy="86" r="4" fill="#f09988" />
        <circle cx="100" cy="86" r="4" fill="rgba(244,240,232,0.35)" />
        {lines.map((line, index) => (
          <text
            key={line}
            x="68"
            y={124 + index * 32}
            fill={index === 3 ? "#f09988" : "#f4f0e8"}
            fontFamily="ui-monospace, monospace"
            fontSize="13"
          >
            {line}
          </text>
        ))}
        <rect x="464" y="96" width="128" height="176" rx="10" fill="#101a2b" stroke="#f09988" />
        <text x="528" y="150" textAnchor="middle" fill="#f09988" fontFamily="ui-monospace, monospace" fontSize="12">
          PAGE
        </text>
        <text x="528" y="182" textAnchor="middle" fill="#f4f0e8" fontFamily="ui-monospace, monospace" fontSize="22">
          4m
        </text>
        <text x="528" y="210" textAnchor="middle" fill="rgba(244,240,232,0.7)" fontFamily="ui-monospace, monospace" fontSize="11">
          timeline
        </text>
      </svg>
    </CoverShell>
  );
}
