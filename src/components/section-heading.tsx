export function SectionHeading({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-coral uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.03em] sm:text-6xl">
        {title}
      </h2>
      {lede ? (
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{lede}</p>
      ) : null}
    </div>
  );
}
