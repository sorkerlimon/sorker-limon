import { CoverShell } from "./frame";

const bars = [28, 46, 70, 40, 88, 54, 96, 62, 44, 78, 36, 84, 50, 66, 32, 74, 48, 90, 42, 60];

export function VoiceCover() {
  return (
    <CoverShell kicker="Voice">
      <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
        <rect x="48" y="78" width="16" height="16" rx="8" fill="#cf4632" />
        <text x="74" y="91" fill="#f09988" fontFamily="ui-monospace, monospace" fontSize="12">
          REC · Bangla
        </text>
        {bars.map((height, index) => (
          <rect
            key={index}
            x={48 + index * 28}
            y={220 - height}
            width="16"
            height={height}
            rx="3"
            fill={index % 5 === 0 ? "#f09988" : "#f4f0e8"}
            opacity={index % 5 === 0 ? 1 : 0.72}
          />
        ))}
        <text x="48" y="268" fill="rgba(244,240,232,0.72)" fontFamily="ui-monospace, monospace" fontSize="12">
          script → voice → cut → short
        </text>
      </svg>
    </CoverShell>
  );
}
