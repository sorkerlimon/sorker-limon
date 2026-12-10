import { OgFrame, OgMark } from "@/components/og/frame";

export function postOgCard({
  title,
  category,
  date,
  photo,
}: {
  title: string;
  category: string;
  date: string;
  photo: string;
}) {
  return (
    <OgFrame photo={photo}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <OgMark />
        <div style={{ display: "flex", fontSize: 24, color: "#f09988" }}>{category}</div>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: title.length > 60 ? 40 : 46,
          fontWeight: 700,
          letterSpacing: -1.4,
          lineHeight: 1.12,
          maxWidth: 640,
        }}
      >
        {title}
      </div>
      <div style={{ display: "flex", fontSize: 26, color: "#b4bdcb" }}>{date}</div>
    </OgFrame>
  );
}
