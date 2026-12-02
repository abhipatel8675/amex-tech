import { renderOgImage } from "@/lib/ogImage";

export const runtime = "edge";
export const alt = "Hire a Next.js Developer | Amex Technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return renderOgImage("Hire a Next.js Developer", "Production Next.js apps: SaaS, portals, dashboards and AI features.");
}
