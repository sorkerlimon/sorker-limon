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
    <div className="max-w-3xl">
      <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-accent uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.03em] whitespace-pre-line sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {lede ? (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{lede}</p>
      ) : null}
    </div>
  );
}
