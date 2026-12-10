import { CoverShell } from "./frame";

export function GatewayCover() {
  return (
    <CoverShell kicker="Gateway">
      <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
        <rect x="36" y="120" width="140" height="120" rx="10" fill="#101a2b" stroke="rgba(244,240,232,0.28)" />
        <text x="106" y="168" textAnchor="middle" fill="#f4f0e8" fontFamily="ui-monospace, monospace" fontSize="13">
          caller
        </text>
        <text x="106" y="194" textAnchor="middle" fill="#f09988" fontFamily="ui-monospace, monospace" fontSize="12">
          sk-•••••
        </text>
        <path d="M176 180 H250" stroke="#f09988" strokeWidth="2" />
        <rect x="250" y="96" width="150" height="168" rx="10" fill="#cf4632" />
        <text x="325" y="156" textAnchor="middle" fill="#fff" fontFamily="ui-monospace, monospace" fontSize="13">
          redact
        </text>
        <text x="325" y="182" textAnchor="middle" fill="#fff" fontFamily="ui-monospace, monospace" fontSize="13">
          policy
        </text>
        <text x="325" y="220" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontFamily="ui-monospace, monospace" fontSize="11">
          [secret]
        </text>
        <path d="M400 180 H470" stroke="#f09988" strokeWidth="2" />
        <rect x="470" y="120" width="140" height="120" rx="10" fill="#101a2b" stroke="rgba(244,240,232,0.28)" />
        <text x="540" y="176" textAnchor="middle" fill="#f4f0e8" fontFamily="ui-monospace, monospace" fontSize="13">
          model
        </text>
        <text x="540" y="202" textAnchor="middle" fill="rgba(244,240,232,0.65)" fontFamily="ui-monospace, monospace" fontSize="11">
          replay log
        </text>
      </svg>
    </CoverShell>
  );
}
