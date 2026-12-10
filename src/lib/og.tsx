import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { ReactElement } from "react";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export async function loadOgPhoto() {
  const file = await readFile(path.join(process.cwd(), "public/og/limon-og.jpg"));
  return `data:image/jpeg;base64,${file.toString("base64")}`;
}

export async function renderOg(element: ReactElement) {
  const [regular, bold] = await Promise.all([
    readFile(path.join(process.cwd(), "src/fonts/SpaceGrotesk-Regular.ttf")),
    readFile(path.join(process.cwd(), "src/fonts/SpaceGrotesk-Bold.ttf")),
  ]);

  return new ImageResponse(element, {
    ...ogSize,
    fonts: [
      { name: "Space Grotesk", data: regular, weight: 400, style: "normal" },
      { name: "Space Grotesk", data: bold, weight: 700, style: "normal" },
    ],
  });
}
