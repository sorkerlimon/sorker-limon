import type { ReactNode } from "react";

export function CoverShell({ kicker, children }: { kicker: string; children: ReactNode }) {
  return (
    <div className="relative h-full min-h-44 w-full overflow-hidden bg-[#0b1220] text-[#f4f0e8]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(420px_180px_at_8%_0%,rgba(207,70,50,0.42),transparent_62%),radial-gradient(340px_220px_at_100%_100%,rgba(78,126,176,0.28),transparent_58%)]"
      />
      <p className="absolute top-3 left-3 z-10 font-mono text-[10px] tracking-[0.18em] text-[#f09988] uppercase">
        {kicker}
      </p>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
