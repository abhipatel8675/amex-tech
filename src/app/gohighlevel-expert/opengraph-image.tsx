import { renderOgImage } from "@/lib/ogImage";

export const runtime = "edge";
export const alt = "GoHighLevel Expert | Amex Technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return renderOgImage("GoHighLevel Expert", "Funnels, workflows, SMS and API integrations for agencies.");
}
