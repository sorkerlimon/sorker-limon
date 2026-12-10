import type { ReactNode } from "react";

export function CoverShell({ kicker, children }: { kicker: string; children: ReactNode }) {
  return (
    <div className="relative h-full min-h-44 w-full overflow-hidden bg-[#0b1018] text-[#f5f3ef]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(420px_180px_at_8%_0%,rgba(241,90,59,0.36),transparent_62%),radial-gradient(340px_220px_at_100%_100%,rgba(78,126,176,0.22),transparent_58%)]"
      />
      <p className="absolute top-3 left-3 z-10 font-mono text-[10px] tracking-[0.18em] text-[#f15a3b] uppercase">
        {kicker}
      </p>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
