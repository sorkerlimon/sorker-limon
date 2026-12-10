export function CaseArchitecture({ items }: { items: string[] }) {
  const width = 760;
  const height = 168;
  const gap = width / items.length;

  return (
    <section className="mt-16">
      <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">Architecture</h2>
      <div className="mt-6 overflow-x-auto border border-line bg-[#0b1220] p-4 text-[#f4f0e8]">
        <svg viewBox={`0 0 ${width} ${height}`} className="min-w-[680px]" role="img" aria-label="Architecture flow">
          <path
            d={`M ${gap / 2} 78 H ${width - gap / 2}`}
            stroke="#f09988"
            strokeWidth="2"
            fill="none"
          />
          {items.map((item, index) => {
            const x = gap * index + gap / 2;
            return (
              <g key={item}>
                <circle cx={x} cy="78" r="18" fill="#cf4632" />
                <text
                  x={x}
                  y="83"
                  textAnchor="middle"
                  fill="#fff"
                  fontFamily="ui-monospace, monospace"
                  fontSize="11"
                >
                  {String(index + 1).padStart(2, "0")}
                </text>
                <text
                  x={x}
                  y="128"
                  textAnchor="middle"
                  fill="#f4f0e8"
                  fontFamily="ui-sans-serif, system-ui, sans-serif"
                  fontSize="13"
                >
                  {item}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <li key={item} className="border border-line bg-card px-4 py-3">
            <span className="font-mono text-[11px] text-coral">{String(index + 1).padStart(2, "0")}</span>
            <p className="mt-1 font-display text-lg font-semibold">{item}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
