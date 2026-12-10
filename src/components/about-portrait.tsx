"use client";

import Image from "next/image";
import { useState } from "react";

export function AboutPortrait({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div className="grid h-full min-h-full place-items-center bg-[#0c121c] px-6 text-center text-[#f5f3ef]">
        <p className="font-display text-3xl font-semibold tracking-[-0.03em]">Portrait unavailable</p>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 1024px) 40vw, 100vw"
      className="object-cover object-[72%_28%]"
      onError={() => setFailed(true)}
    />
  );
}
