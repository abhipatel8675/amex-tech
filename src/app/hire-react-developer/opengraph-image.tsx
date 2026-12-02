import { renderOgImage } from "@/lib/ogImage";

export const runtime = "edge";
export const alt = "Hire a React Developer | Amex Technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return renderOgImage("Hire a React Developer", "Web apps, dashboards and admin panels in React and TypeScript.");
}
