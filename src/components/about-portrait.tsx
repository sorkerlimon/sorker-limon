"use client";

import Image from "next/image";
import { useState } from "react";

export function AboutPortrait({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div className="grid h-full min-h-full place-items-center bg-[#0c1828] px-6 text-center text-[#f4f0e8]">
        <p className="font-display text-3xl font-semibold tracking-[-0.03em]">Add a portrait</p>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 1024px) 40vw, 100vw"
      className="object-cover object-[78%_30%]"
      onError={() => setFailed(true)}
    />
  );
}
