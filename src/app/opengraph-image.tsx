import { homeOgCard } from "@/components/og/home-card";
import { loadOgPhoto, ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "MD Limon — DevSecOps Engineer · Agentic AI · Cloud Security";
export const size = ogSize;
export const contentType = ogContentType;

export default async function OpenGraphImage() {
  return renderOg(homeOgCard(await loadOgPhoto()));
}
