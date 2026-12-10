import type { ReactNode } from "react";
import { logoSvgMarkup } from "@/components/logo-paths";

const shell = {
  width: "100%",
  height: "100%",
  display: "flex",
  backgroundColor: "#081018",
  color: "#f4f0e8",
  fontFamily: "Space Grotesk",
} as const;

export function OgFrame({ children, photo }: { children: ReactNode; photo: string }) {
  return (
    <div style={shell}>
      <div style={{ width: 16, backgroundColor: "#cf4632" }} />
      <div style={{ display: "flex", flex: 1, alignItems: "center", padding: "48px 40px 48px 56px" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            flex: 1,
            paddingRight: 28,
          }}
        >
          {children}
        </div>
        <OgPortrait photo={photo} />
      </div>
    </div>
  );
}

function OgPortrait({ photo }: { photo: string }) {
  return (
    <div
      style={{
        display: "flex",
        padding: 4,
        borderRadius: 32,
        backgroundImage: "linear-gradient(160deg, #ff6b4a, #ffb199)",
        boxShadow: "0 0 42px rgba(255,107,74,0.42)",
      }}
    >
      <div style={{ display: "flex", width: 340, height: 408, borderRadius: 28, overflow: "hidden", position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt=""
          width={340}
          height={408}
          style={{ objectFit: "cover", objectPosition: "72% 16%" }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 110,
            backgroundImage: "linear-gradient(to top, #081018, rgba(8,16,24,0))",
          }}
        />
      </div>
    </div>
  );
}

export function OgMark() {
  const src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(logoSvgMarkup())}`;
  return (
    <div style={{ display: "flex", alignItems: "center", fontSize: 28, fontWeight: 700 }}>
      {/* ImageResponse only accepts img, not next/image. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} width={56} height={56} alt="" style={{ marginRight: 16 }} />
      MD Limon
    </div>
  );
}
