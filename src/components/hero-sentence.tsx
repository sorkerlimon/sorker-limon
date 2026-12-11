/** Static hero headline — rotating-word animation removed. */
export function HeroHeadline({
  before,
  highlight,
  after,
}: {
  before: string;
  highlight: string;
  after: string;
}) {
  return (
    <span className="block text-balance">
      <span className="text-foreground">{before}</span>
      <span className="text-accent">{highlight}</span>
      <span className="text-foreground">{after}</span>
    </span>
  );
}
