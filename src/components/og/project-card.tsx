import { OgFrame, OgMark } from "@/components/og/frame";

export function projectOgCard({
  title,
  metric,
  metricLabel,
  photo,
}: {
  title: string;
  metric: string;
  metricLabel: string;
  photo: string;
}) {
  return (
    <OgFrame photo={photo}>
      <OgMark />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 36 ? 42 : 48,
            fontWeight: 700,
            letterSpacing: -1.4,
            lineHeight: 1.08,
            maxWidth: 640,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "baseline", marginTop: 28 }}>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 700, color: "#f09988" }}>{metric}</div>
          <div style={{ display: "flex", marginLeft: 18, fontSize: 28, color: "#b4bdcb" }}>{metricLabel}</div>
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 24, color: "#b4bdcb" }}>Selected work</div>
    </OgFrame>
  );
}
