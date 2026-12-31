// Systems shown in the homepage hero. Every step restates something already
// published in that project's case study in projects.ts (checked by
// tests/hero-systems.mjs), so update the case study first if a fact changes.
export type HeroSystem = {
  slug: string;
  tab: string;
  icon: "factory" | "chart" | "phone" | "handshake" | "scan";
  industry: string;
  title: string;
  client: string;
  steps: readonly { label: string; detail: string }[];
};

export const heroSystems: readonly HeroSystem[] = [
  {
    slug: "ultra-windows",
    tab: "Quoting",
    icon: "factory",
    industry: "Manufacturing",
    title: "From quote to delivery",
    client: "Ultra Windows",
    steps: [
      { label: "Design", detail: "Windows and doors with a live 3D preview" },
      { label: "Price", detail: "Instant, customer-specific pricing" },
      { label: "Produce", detail: "Orders flow into production scheduling" },
      { label: "Deliver", detail: "Route planning and a driver app" },
    ],
  },
  {
    slug: "cypress-bridge",
    tab: "Analytics",
    icon: "chart",
    industry: "Healthcare consulting",
    title: "Hospital data executives can use",
    client: "Cypress Bridge",
    steps: [
      { label: "Collect", detail: "Public CMS hospital data, on a schedule" },
      { label: "Clean", detail: "Scattered files become one database" },
      { label: "Compare", detail: "State and national figures side by side" },
      { label: "Decide", detail: "Filterable cards and trend charts" },
    ],
  },
  {
    slug: "wavv-ghl-integration",
    tab: "CRM",
    icon: "phone",
    industry: "Real estate",
    title: "A pipeline that updates itself",
    client: "Wavv and GoHighLevel",
    steps: [
      { label: "Call", detail: "Reps work only in the Wavv dialer" },
      { label: "Label", detail: "15 automations mark the pipeline stage" },
      { label: "Move", detail: "15 GoHighLevel workflows move the deals" },
      { label: "Check", detail: "Results confirmed in GoHighLevel" },
    ],
  },
  {
    slug: "nexus-by-aps",
    tab: "Purchasing",
    icon: "handshake",
    industry: "Procurement",
    title: "Supplier bids in one place",
    client: "Nexus by APS",
    steps: [
      { label: "Request", detail: "An eight-step guide for quote requests" },
      { label: "Bid", detail: "Suppliers submit bids with documents" },
      { label: "Track", detail: "Live status for every bid" },
      { label: "Report", detail: "Cost savings and supplier performance" },
    ],
  },
  {
    slug: "moja-platform",
    tab: "Clinics",
    icon: "scan",
    industry: "Medical imaging",
    title: "Scans patients can open",
    client: "Moja Platform",
    steps: [
      { label: "Receive", detail: "Two ways for clinics to send scans" },
      { label: "Secure", detail: "Each scan becomes a secure link" },
      { label: "Notify", detail: "SMS or WhatsApp, depending on country" },
      { label: "Open", detail: "On a basic phone, no app or login" },
    ],
  },
];
