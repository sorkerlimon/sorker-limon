export function CaseApproach({ steps }: { steps: string[] }) {
  return (
    <section className="mt-16">
      <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">Approach</h2>
      <ol className="mt-6 space-y-4">
        {steps.map((step, index) => (
          <li key={step} className="grid grid-cols-[auto_1fr] gap-4 border-t border-line pt-4">
            <span className="font-mono text-[12px] text-coral">{String(index + 1).padStart(2, "0")}</span>
            <p className="leading-relaxed">{step}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
