"use client";

import { useState } from "react";
import { siteUrl } from "@/lib/site-url";

export function ShareRow({ title, slug }: { title: string; slug: string }) {
  const url = `${siteUrl}/blog/${slug}`;
  const [copied, setCopied] = useState(false);
  const x = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
  const linkedin = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  return (
    <div className="mt-6 flex flex-wrap gap-2">
      <a href={x} className="rounded-full border border-line px-3 py-1.5 text-sm hover:border-line-strong">
        X
      </a>
      <a href={linkedin} className="rounded-full border border-line px-3 py-1.5 text-sm hover:border-line-strong">
        LinkedIn
      </a>
      <button
        type="button"
        className="rounded-full border border-line px-3 py-1.5 text-sm hover:border-line-strong"
        onClick={() => {
          void navigator.clipboard.writeText(url).then(() => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
          });
        }}
      >
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
