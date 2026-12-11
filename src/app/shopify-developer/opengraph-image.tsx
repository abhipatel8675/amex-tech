import { renderOgImage } from "@/lib/ogImage";

export const runtime = "edge";
export const alt = "Hire a Shopify Developer | Amex Technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return renderOgImage("Hire a Shopify Developer", "Custom store design, front-end development and fixes on Shopify.");
}
