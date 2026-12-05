import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-XSS-Protection", value: "1; mode=block" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  compress: true,
  images: {
    // Vercel's image optimization quota is exhausted (402); serve originals from the CDN instead.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      // Portfolio images uploaded from /admin/portfolio
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/portfolio/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80, 95],
    minimumCacheTTL: 2592000,
  },
  async redirects() {
    return [
      // Merged into the GitHub guide (export section) on 2026-12-03.
      { source: "/blog/how-to-export-code-from-lovable", destination: "/blog/how-to-connect-github-with-lovable", permanent: true },
      // Case studies removed on 2026-11-25 (were 404 in Search Console).
      ...["emigo", "hoursheets", "agency-site"].map((slug) => ({
        source: `/portfolio/${slug}`,
        destination: "/portfolio",
        statusCode: 301 as const,
      })),
      // Old location-based page addresses now point to the matching service pages.
      { source: "/los-angeles", destination: "/web-and-ai-development", permanent: true },
      { source: "/la-website", destination: "/trade-business-websites", permanent: true },
      { source: "/law-firm-web-design-los-angeles", destination: "/law-firm-web-design", permanent: true },
      { source: "/affordable-web-design-los-angeles", destination: "/affordable-web-design", permanent: true },
      { source: "/google-business-profile-setup-los-angeles", destination: "/google-business-profile-setup", permanent: true },
      {
        source: "/portfolio/wolfeprppertyporta",
        destination: "/portfolio/wolfe-property",
        permanent: true,
      },
      // Duplicate case studies (same client listed twice) now point to the one we keep.
      ...[
        ["expert-village", "expert-village-media"],
        ["ultrawindows", "ultra-windows"],
        ["thebuttercreambus", "buttercream-bus"],
        ["island-traffic", "island-traffic-defense"],
        ["eastendvintagesale", "east-end-vintage-sale"],
        ["wideeyedgiantcom", "wide-eyed-giant"],
        ["moler-ai", "molar-ai"],
        ["herruby", "herruby-app"],
        ["cdieng", "tiancheng-development-group"],
        ["portland-self-defense", "portland-self-defense-crm"],
      ].map(([from, to]) => ({
        source: `/portfolio/${from}`,
        destination: `/portfolio/${to}`,
        permanent: true,
      })),
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.amextechnology.com" }],
        destination: "https://amextechnology.com/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      // Static link-in-bio page (public/link-in-bio/index.html) at amextechnology.com/link-in-bio.
      { source: "/link-in-bio", destination: "/link-in-bio/index.html" },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/services",
        headers: [{ key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=()" }],
      },
      {
        source: "/ai-operations-agent",
        headers: [{ key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=()" }],
      },
      {
        source: "/demos/fairpour/index.html",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
