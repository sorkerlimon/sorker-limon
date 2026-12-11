/** Compact horizontal flow from existing project.architecture — no invented steps. */
export function ProjectFlow({ steps }: { steps: string[] }) {
  const nodes = steps.slice(0, 5);

  return (
    <div
      className="flex h-full min-h-[7.5rem] items-center overflow-x-auto px-4 py-5 sm:px-5"
      role="img"
      aria-label={`Flow: ${nodes.join(" → ")}`}
    >
      <ol className="flex w-full min-w-0 items-stretch gap-1.5 sm:gap-2">
        {nodes.map((step, index) => (
          <li key={`${step}-${index}`} className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2">
            <div className="flex min-h-[3.25rem] min-w-0 flex-1 items-center justify-center rounded-lg border border-white/15 bg-[#121720] px-1.5 py-2 text-center sm:min-h-[3.5rem] sm:px-2">
              <span className="font-mono text-[10px] leading-snug tracking-[0.04em] text-[#e8eaef] sm:text-[11px]">
                {step}
              </span>
            </div>
            {index < nodes.length - 1 ? (
              <span
                aria-hidden
                className="shrink-0 font-mono text-[11px] text-accent sm:text-sm"
              >
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
