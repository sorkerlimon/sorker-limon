import { CoverShell } from "./frame";

function Diagram({
  kicker,
  nodes,
}: {
  kicker: string;
  nodes: [string, string, string];
}) {
  return (
    <CoverShell kicker={kicker}>
      <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
        <rect x="48" y="118" width="150" height="124" rx="12" fill="#121720" stroke="rgba(245,243,239,0.22)" />
        <text x="123" y="186" textAnchor="middle" fill="#f5f3ef" fontFamily="ui-monospace, monospace" fontSize="14">
          {nodes[0]}
        </text>
        <path d="M198 180 H278" stroke="#f15a3b" strokeWidth="2" />
        <rect x="278" y="98" width="168" height="164" rx="12" fill="#f15a3b" />
        <text x="362" y="186" textAnchor="middle" fill="#fff" fontFamily="ui-monospace, monospace" fontSize="14">
          {nodes[1]}
        </text>
        <path d="M446 180 H526" stroke="#f15a3b" strokeWidth="2" />
        <rect x="526" y="118" width="66" height="124" rx="12" fill="#121720" stroke="rgba(245,243,239,0.22)" />
        <text
          x="559"
          y="186"
          textAnchor="middle"
          fill="rgba(245,243,239,0.72)"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
          transform="rotate(-90 559 186)"
        >
          {nodes[2]}
        </text>
      </svg>
    </CoverShell>
  );
}

export function PaymentCover() {
  return <Diagram kicker="Payments" nodes={["Client", "AuthPay", "AWS"]} />;
}

export function EducationCover() {
  return <Diagram kicker="EdTech" nodes={["Learners", "Classtune", "Azure"]} />;
}

export function HrCover() {
  return <Diagram kicker="AI SaaS" nodes={["Teams", "DreamHR", "AI"]} />;
}

export function MarketplaceCover() {
  return <Diagram kicker="Marketplace" nodes={["Sellers", "MewZones", "API"]} />;
}

export function GamingCover() {
  return <Diagram kicker="Gaming" nodes={["Players", "Unity", "Cloud"]} />;
}
