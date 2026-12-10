import type { BlogCategory } from "@/lib/blog-types";

export function BlogCover({ category }: { category: BlogCategory }) {
  return (
    <div className="relative h-full min-h-40 w-full overflow-hidden bg-[#0b1220] text-[#f4f0e8]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(380px_160px_at_8%_0%,rgba(207,70,50,0.45),transparent_62%),radial-gradient(280px_180px_at_100%_100%,rgba(78,126,176,0.28),transparent_55%)]"
      />
      <p className="absolute top-3 left-3 z-10 font-mono text-[10px] tracking-[0.18em] text-[#f09988] uppercase">
        {category}
      </p>
      <svg viewBox="0 0 640 320" className="relative z-10 h-full w-full" aria-hidden="true">
        {category === "Agentic AI" ? <Agentic /> : null}
        {category === "Security" ? <Security /> : null}
        {category === "DevSecOps" ? <Pipeline /> : null}
        {category === "Infrastructure" ? <Infra /> : null}
      </svg>
    </div>
  );
}

function Agentic() {
  return (
    <>
      <circle cx="250" cy="170" r="34" fill="#cf4632" />
      <circle cx="390" cy="120" r="22" fill="#101a2b" stroke="#f09988" />
      <circle cx="430" cy="210" r="22" fill="#101a2b" stroke="rgba(244,240,232,0.45)" />
      <path d="M284 160 H368 M280 186 H408" stroke="#f09988" strokeWidth="2" />
      <text x="250" y="175" textAnchor="middle" fill="#fff" fontSize="12" fontFamily="ui-monospace, monospace">
        ID
      </text>
    </>
  );
}

function Security() {
  return (
    <path
      d="M320 70 L430 110 V190 C430 240 380 270 320 286 C260 270 210 240 210 190 V110 Z"
      fill="#101a2b"
      stroke="#f09988"
      strokeWidth="3"
    />
  );
}

function Pipeline() {
  const nodes = ["Scan", "Fix", "Review"];
  return (
    <>
      <path d="M150 170 H490" stroke="#f09988" strokeWidth="2" />
      {nodes.map((label, index) => (
        <g key={label}>
          <rect
            x={150 + index * 120}
            y="138"
            width="96"
            height="64"
            rx="8"
            fill={index === 1 ? "#cf4632" : "#101a2b"}
            stroke="#f09988"
          />
          <text
            x={198 + index * 120}
            y="176"
            textAnchor="middle"
            fill="#f4f0e8"
            fontSize="14"
            fontFamily="ui-monospace, monospace"
          >
            {label}
          </text>
        </g>
      ))}
    </>
  );
}

function Infra() {
  const bars = [70, 96, 120, 150, 188];
  return (
    <>
      {bars.map((height, index) => (
        <rect
          key={height}
          x={170 + index * 64}
          y={250 - height}
          width="36"
          height={height}
          rx="4"
          fill={index === bars.length - 1 ? "#f09988" : "#f4f0e8"}
          opacity={index === bars.length - 1 ? 1 : 0.75}
        />
      ))}
    </>
  );
}
