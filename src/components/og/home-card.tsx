import { OgFrame, OgMark } from "@/components/og/frame";

export function homeOgCard(photo: string) {
  return (
    <OgFrame photo={photo}>
      <OgMark />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 28, color: "#f09988", marginBottom: 22 }}>
          DevSecOps Engineer · Agentic AI · Cloud Security
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", maxWidth: 640, fontSize: 52, fontWeight: 700, letterSpacing: -1.4, lineHeight: 1.05 }}>
          <span>Secure your</span>
          <span style={{ color: "#f09988", marginLeft: 16 }}>Infrastructure</span>
          <span style={{ marginLeft: 16 }}>with AI Agents.</span>
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 24, color: "#b4bdcb" }}>Agents, cloud security, and the systems around them.</div>
    </OgFrame>
  );
}
