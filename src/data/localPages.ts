// Niche service landing pages for businesses anywhere in the world.
// Each entry targets a specific, lower-competition search (checked against the
// live search results, not just a tool's difficulty score) and renders through
// src/components/local/LocalLandingPage.tsx. Keep claims factual: no invented
// clients, rankings or results.

export type LocalPage = {
  slug: string;
  /** Page <title> without the brand suffix. */
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  breadcrumb: string;
  /** Contact form "service" preset. */
  service: string;
  ctaLabel: string;
  priceNote?: string;
  includedTitle: string;
  included: { title: string; body: string }[];
  problemsTitle: string;
  problems: string[];
  stepsTitle: string;
  steps: { title: string; body: string }[];
  faq: { question: string; answer: string }[];
  /** Links to other pages on the site, for internal linking. */
  related: { label: string; href: string }[];
  /** Portfolio project slugs shown as previous work. */
  work?: string[];
};

const REACH_NOTE =
  "We work remotely with clients across the US, UK, Australia, Canada and beyond, and arrange calls in your time zone.";

export const localPages: LocalPage[] = [
  {
    slug: "law-firm-web-design",
    title: "Law Firm Web Design",
    description:
      "Fast, credible websites for law firms and solo attorneys worldwide: practice-area pages, intake forms, Google Business Profile and local SEO. Fixed quote before work starts.",
    eyebrow: "For law firms & solo attorneys",
    h1: "Law firm websites that turn searches into consultations.",
    intro:
      "We build fast, professional websites for law firms and solo practitioners anywhere: clear practice-area pages, a secure intake form, and local SEO so you show up when people search for a lawyer in your area. You get a written, fixed quote before any work starts.",
    breadcrumb: "Law Firm Web Design",
    service: "Law firm website",
    ctaLabel: "Get a free quote",
    includedTitle: "What a law firm site needs",
    included: [
      {
        title: "Practice-area pages",
        body: "One page per practice area (personal injury, family, immigration, criminal defense, estate planning…), written around how clients actually search.",
      },
      {
        title: "Intake and consultation booking",
        body: "A short intake form and a booking link, with every request sent to your email and phone so no lead waits overnight.",
      },
      {
        title: "Attorney profiles that build trust",
        body: "Bar admission, education, languages spoken and case focus, presented clearly so a prospective client knows who they'll work with.",
      },
      {
        title: "Local SEO and Google Business Profile",
        body: "Page titles, behind-the-scenes page details, consistent business details and a properly set-up Google Business Profile so you can appear in the map results.",
      },
      {
        title: "Fast and mobile-first",
        body: "Most people looking for a lawyer search on their phone, often under stress. Pages load fast and the call button is always one tap away.",
      },
      {
        title: "You own everything",
        body: "Domain, hosting and Google accounts stay in the firm's name. No lock-in, no proprietary platform you can't leave.",
      },
    ],
    problemsTitle: "Signs your current site is costing you clients",
    problems: [
      "It's slow or hard to use on a phone",
      "There's one generic 'Practice Areas' page instead of a page per service",
      "Contact requests go to an inbox nobody checks quickly",
      "The firm doesn't appear in Google's map results for its own neighbourhood",
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "Short call", body: "We go through your practice areas, the clients you want and your current site." },
      { title: "Fixed quote", body: "You get a written, itemised quote and timeline. Nothing starts until you approve it." },
      { title: "Build and review", body: "You review every page before launch. Your firm approves all content." },
      { title: "Launch and Google setup", body: "We connect your domain, submit the site to Google and set up your Business Profile." },
    ],
    faq: [
      {
        question: "Do you write the content for practice-area pages?",
        answer:
          "We draft clear, plain-English pages based on a short questionnaire and your input. Your firm reviews and approves every page before it goes live, because you are responsible for what your website says.",
      },
      {
        question: "Do you follow attorney advertising rules?",
        answer:
          "We avoid the common problems, such as guarantees of results, unverifiable 'best lawyer' claims and testimonials without the required context, and we flag anything that may need a disclaimer. Final compliance with the professional conduct and advertising rules where you practise is the firm's call, so your firm approves all content.",
      },
      {
        question: "Can you redesign our existing website?",
        answer:
          "Yes. We can rebuild it on a faster platform, keep your existing page addresses where possible so you don't lose Google rankings, and redirect any pages that move.",
      },
      {
        question: "How much does a law firm website cost?",
        answer:
          "It depends on the number of practice areas and features such as booking, intake forms or multiple languages. We send a written, fixed quote after a short call, before any work starts.",
      },
      { question: "What areas do you serve?", answer: `Law firms anywhere in the world. ${REACH_NOTE}` },
    ],
    work: ["island-traffic-defense", "wolfe-property", "tiancheng-development-group"],
    related: [
      { label: "Google Business Profile setup", href: "/google-business-profile-setup" },
      { label: "Web & AI development", href: "/web-and-ai-development" },
      { label: "Free Website Grader", href: "/tools/website-grader" },
    ],
  },
  {
    slug: "affordable-web-design",
    title: "Affordable Web Design for Small Businesses",
    description:
      "Affordable websites for small businesses anywhere: 5 pages, your own domain, a contact or quote form and Google setup, with a fixed written quote and no monthly fee.",
    eyebrow: "Affordable web design",
    h1: "A professional website for your business, without agency overhead.",
    intro:
      "We build clean, fast 5-page websites for small businesses around the world: your own domain, a contact or quote form, Google basics set up, and no monthly hosting fee. You get a written, fixed quote before any work starts.",
    breadcrumb: "Affordable Web Design",
    service: "Websites & Web Apps",
    ctaLabel: "Get my website",
    includedTitle: "What's included",
    included: [
      { title: "5-page website", body: "Home, Services, Gallery, Reviews and Contact, written for your business and your area." },
      { title: "Your own domain", body: "yourbusiness.com, registered in your name, so you always own it." },
      { title: "Contact or quote form", body: "Every request goes to your email and phone, so you get leads even when you can't pick up." },
      { title: "Built for phones", body: "Tap-to-call and the form on every page, because most customers find you on their phone." },
      { title: "Google basics", body: "Search Console, sitemap, page titles and local business details so you can show up in local searches." },
      { title: "No monthly hosting fee", body: "Fast, secure hosting with no monthly bill. You own the site and the domain." },
    ],
    problemsTitle: "Why 'cheap' websites usually fail",
    problems: [
      "They stay on a free builder address like yourname.wixsite.com that customers don't trust",
      "There's no form, so visitors who don't want to call just leave",
      "They look broken on a phone",
      "Nobody set up Google, so the site never shows up in searches",
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "Tell us about your business", body: "Your services, area, photos and any current site. Takes about 5 minutes." },
      { title: "We build it", body: "You see a full preview before anything goes live." },
      { title: "Live in about 5 days", body: "We connect your domain, test the form with you and submit the site to Google." },
    ],
    faq: [
      {
        question: "How do you keep it affordable?",
        answer:
          "We use a proven 5-page structure for small businesses instead of designing every site from scratch. You get a professional result without big-agency overhead, and a fixed quote before we start.",
      },
      { question: "Are there monthly fees?", answer: "No. Hosting is included with no monthly bill. Ongoing updates and local SEO are optional." },
      { question: "What if I need more than 5 pages or online booking or payments?", answer: "We'll send a written quote for the extra pages or features before starting. You only pay for what you ask for." },
      { question: "I already have a website. Can you redo it?", answer: "Yes. Run the free Website Grader to see what's holding it back, and we'll rebuild it on your own domain." },
      { question: "What areas do you serve?", answer: `Small businesses anywhere. ${REACH_NOTE}` },
    ],
    work: ["portland-web-designing-studio", "buttercream-bus", "east-end-vintage-sale"],
    related: [
      { label: "Websites for trade businesses", href: "/trade-business-websites" },
      { label: "Free Website Grader", href: "/tools/website-grader" },
      { label: "Google Business Profile setup", href: "/google-business-profile-setup" },
    ],
  },
  {
    slug: "google-business-profile-setup",
    title: "Google Business Profile Setup",
    description:
      "We set up, verify and optimise your Google Business Profile so your local business can appear in Google Maps and local search: categories, services, photos, reviews and website link.",
    eyebrow: "Google Business Profile",
    h1: "Get your business on Google Maps, set up properly.",
    intro:
      "Your Google Business Profile is often the first thing customers see, before your website. We set it up or fix it: the right categories, services, hours, photos and website link, and a simple way to collect reviews, so your business can appear in the map results for your area.",
    breadcrumb: "Google Business Profile Setup",
    service: "Google Business Profile setup",
    ctaLabel: "Get my profile set up",
    includedTitle: "What we set up",
    included: [
      { title: "Create or claim your profile", body: "New profile, or recover and claim one that already exists for your business." },
      { title: "Verification help", body: "We walk you through Google's verification (often a short video), since it must be done by the owner." },
      { title: "Categories and services", body: "The primary and secondary categories and service list that match how customers search." },
      { title: "Service area or address", body: "Storefront address, or a service area with your home address hidden if you work at customers' locations." },
      { title: "Photos, hours and website link", body: "Logo, cover, real work photos, opening hours and a link to the right page of your website." },
      { title: "Review link", body: "A short link and message you can send customers so collecting Google reviews takes seconds." },
    ],
    problemsTitle: "Common profile problems we fix",
    problems: [
      "Wrong or too-broad primary category",
      "Home address showing publicly when it shouldn't",
      "No website link, or a link to a page that doesn't load",
      "Duplicate or unverified listings splitting your reviews",
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "Send your details", body: "Business name, address or service area, services, hours and a few photos." },
      { title: "We set it up", body: "We build or fix the profile and prepare everything for verification." },
      { title: "You verify, we finish", body: "You complete Google's owner verification; we finish the setup and send your review link." },
    ],
    faq: [
      {
        question: "Can you guarantee I'll rank #1 on Google Maps?",
        answer:
          "No one can honestly guarantee a ranking. Map results depend on distance, relevance and reputation. A complete, accurate profile plus steady reviews gives you the best chance, and that is what we set up.",
      },
      {
        question: "Why do I have to do the verification myself?",
        answer:
          "Google requires the business owner to verify, often with a short video showing the business. We prepare everything and guide you through it.",
      },
      {
        question: "I work from home. Will my address be public?",
        answer: "No. Service-area businesses can hide their address and show the areas they serve instead. We set that up for you.",
      },
      {
        question: "Do I need a website too?",
        answer:
          "A profile works without one, but a website gives Google and customers more to trust. See our affordable 5-page website for small businesses.",
      },
      {
        question: "How much does it cost?",
        answer: "Send us your details and we'll reply with a fixed price before any work starts.",
      },
    ],
    work: ["island-traffic-defense", "buttercream-bus", "wolfe-property"],
    related: [
      { label: "Affordable web design", href: "/affordable-web-design" },
      { label: "Law firm web design", href: "/law-firm-web-design" },
      { label: "Web & AI development", href: "/web-and-ai-development" },
    ],
  },
  {
    slug: "hire-nextjs-developer",
    title: "Hire a Next.js Developer",
    description:
      "Hire an experienced Next.js developer for your SaaS, web app or business website: App Router, TypeScript, Supabase, Stripe and Vercel. Remote, in your time zone. Fixed quote or hourly.",
    eyebrow: "Next.js development",
    h1: "Hire a Next.js developer who ships production apps.",
    intro:
      "We build and fix Next.js apps for founders, agencies and businesses: SaaS products, client portals, dashboards, marketing sites and AI features. TypeScript, App Router, server actions, Supabase or Postgres, Stripe, deployed on Vercel. You get a written quote before work starts, or hire us hourly.",
    breadcrumb: "Hire a Next.js Developer",
    service: "Websites & Web Apps",
    ctaLabel: "Get a free quote",
    includedTitle: "What we build with Next.js",
    included: [
      { title: "SaaS and MVPs", body: "Auth, roles, billing with Stripe, dashboards and admin panels, built to launch and then grow." },
      { title: "Client portals and dashboards", body: "Logins for your customers or team, file uploads, status tracking and reports on top of Postgres or Supabase." },
      { title: "Fast business websites", body: "SEO-ready pages with clean titles, schema and sitemaps, scoring well on Core Web Vitals on mobile." },
      { title: "AI features", body: "OpenAI or Claude for chat, document reading, search and automations, with the data stored properly in your database." },
      { title: "Rescue and takeover", body: "Fixing a broken build, a slow app or an app made with Lovable, Bolt or another developer, and taking it to production." },
      { title: "You own the code", body: "Everything lives in your GitHub and your Vercel account. Clear handover, no lock-in." },
    ],
    problemsTitle: "When it's time to bring in a Next.js developer",
    problems: [
      "Your app works on your laptop but the Vercel build fails",
      "Pages are slow and Google Search Console shows poor Core Web Vitals",
      "An AI builder got you 80% of the way and now every change breaks something",
      "Your current developer stopped replying and you need someone to take over",
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "Short call", body: "We go through what you're building, your current code (if any) and your deadline." },
      { title: "Code review or plan", body: "For existing apps we review the repo first. For new builds you get a scoped plan." },
      { title: "Fixed quote or hourly", body: "You choose. Nothing starts until you approve it." },
      { title: "Build, preview, launch", body: "You test every feature on a preview link before it goes live." },
    ],
    faq: [
      { question: "Do you work with the App Router and server actions?", answer: "Yes. New projects use the App Router, TypeScript and server actions or route handlers, and we also maintain older Pages Router apps." },
      { question: "Which databases and services do you use with Next.js?", answer: "Most often Supabase or Postgres (with Prisma or Drizzle), Stripe for payments, Resend for email, and Vercel for hosting. We fit in with what you already use." },
      { question: "Can you take over an existing Next.js project?", answer: "Yes. We start with a code review, tell you honestly what state it's in, then fix the urgent issues first." },
      { question: "How much does it cost to hire a Next.js developer?", answer: "It depends on the scope. Small fixes can be done hourly; full builds get a written, fixed quote after a short call. There's also a detailed breakdown in our blog post on Next.js developer costs." },
      { question: "What time zones do you work in?", answer: `Clients anywhere. ${REACH_NOTE}` },
    ],
    work: ["hmd", "periscope-email", "goswiftfund"],
    related: [
      { label: "Cost to hire a Next.js developer", href: "/blog/hire-nextjs-developer-india-cost" },
      { label: "Supabase developer", href: "/supabase-developer" },
      { label: "Hire a React developer", href: "/hire-react-developer" },
      { label: "WordPress to Next.js", href: "/blog/wordpress-to-nextjs-business-website" },
    ],
  },
  {
    slug: "gohighlevel-expert",
    title: "GoHighLevel Expert for Agencies & Businesses",
    description:
      "GoHighLevel expert for agencies and businesses: funnels and websites, workflows, pipelines, calendars, SMS/A2P setup, custom API integrations and snapshots. Fixed quote before work starts.",
    eyebrow: "GoHighLevel (GHL) expert",
    h1: "A GoHighLevel expert to build and fix your funnels, workflows and integrations.",
    intro:
      "We set up and fix GoHighLevel for agencies and businesses: websites and funnels, forms, calendars, pipelines, automation workflows, missed-call text-back, review requests, and custom integrations through the GHL API. You get a written quote before any work starts.",
    breadcrumb: "GoHighLevel Expert",
    service: "CRM & Automation",
    ctaLabel: "Get a free quote",
    includedTitle: "What we do in GoHighLevel",
    included: [
      { title: "Websites and funnels", body: "Landing pages, full websites and multi-step funnels built in GHL, connected to your own domain." },
      { title: "Workflows and automations", body: "Instant replies to new leads, follow-up sequences, appointment reminders, review requests and pipeline moves." },
      { title: "Pipelines and calendars", body: "A pipeline that matches how you actually sell, plus booking calendars with confirmations and reminders." },
      { title: "SMS and A2P 10DLC", body: "Phone numbers, missed-call text-back and help getting A2P registration right before you send US texts." },
      { title: "Custom API integrations", body: "Connecting GHL to your other tools (dialers, forms, websites, databases) through the GoHighLevel API and webhooks." },
      { title: "Snapshots for agencies", body: "Reusable sub-account setups so your agency can launch new clients in minutes." },
    ],
    problemsTitle: "Common GoHighLevel problems we fix",
    problems: [
      "Leads come in but nobody gets an instant reply",
      "Workflows fire twice, or not at all",
      "The domain or SSL won't connect to your funnel",
      "Texts are blocked because A2P registration isn't done",
      "Emails land in spam because the sending domain isn't set up (SPF, DKIM, DMARC)",
      "Form and survey submissions don't create contacts or go to the wrong pipeline stage",
      "Calendar bookings double-book or show the wrong time zone",
      "Missed-call text-back doesn't send",
      "Zapier or webhook integrations stop working without any error",
      "Review requests never go out after a job is done",
      "Snapshots break when loaded into a new sub-account",
      "Reports don't show which ads or sources bring in leads",
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "Short call", body: "We look at your account and what you want leads to experience." },
      { title: "Fixed quote", body: "A written, itemised quote. Nothing starts until you approve it." },
      { title: "Build and test", body: "We build in your account and test every form, workflow and message end to end." },
      { title: "Handover", body: "A short walkthrough so your team knows how everything works." },
    ],
    faq: [
      { question: "Do you need my GoHighLevel login?", answer: "No. You add us as a staff user (Admin role) in your sub-account, so you never share your password and can remove access at any time." },
      { question: "Do you work with white-label GoHighLevel accounts?", answer: "Yes. We log in through your agency's white-label URL and work the same way." },
      { question: "Can you integrate GoHighLevel with other software?", answer: "Yes, through the GoHighLevel API and webhooks. We've connected GHL to dialers, custom websites and external forms." },
      { question: "How much does GoHighLevel setup cost?", answer: "It depends on the number of funnels, workflows and integrations. Send us what you need and we'll reply with a fixed price before any work starts." },
      { question: "Where are your clients?", answer: `Agencies and businesses anywhere. ${REACH_NOTE}` },
    ],
    work: ["wavv-ghl-integration", "portland-self-defense-crm", "divine-reach"],
    related: [
      { label: "GoHighLevel & CRM automation services", href: "/services/crm-automation" },
      { label: "Google Business Profile setup", href: "/google-business-profile-setup" },
      { label: "AI operations agent", href: "/ai-operations-agent" },
    ],
  },
  {
    slug: "hire-react-developer",
    title: "Hire a React Developer",
    description:
      "Hire a React developer for web apps, dashboards and front ends: React, TypeScript, Vite or Next.js, connected to your API, Supabase or Firebase. Remote, fixed quote or hourly.",
    eyebrow: "React development",
    h1: "Hire a React developer for your web app or dashboard.",
    intro:
      "We build and maintain React apps: customer dashboards, admin panels, booking and e-commerce front ends, 3D and map interfaces, and apps that need fixing after an AI builder or another developer. TypeScript, Vite or Next.js, connected to your API, Supabase or Firebase.",
    breadcrumb: "Hire a React Developer",
    service: "Websites & Web Apps",
    ctaLabel: "Get a free quote",
    includedTitle: "What we build with React",
    included: [
      { title: "Web apps and dashboards", body: "Logins, roles, tables, charts and forms that stay fast as your data grows." },
      { title: "Admin panels", body: "Manage products, orders, users and content without touching the database." },
      { title: "Front ends for your API", body: "A clean React front end on top of your existing backend or REST/GraphQL API." },
      { title: "Interactive interfaces", body: "Maps, 3D product configurators, real-time updates and drag-and-drop." },
      { title: "Lovable, Bolt and Replit apps", body: "Taking AI-built React apps to production: fixing bugs, auth, database rules and deployment." },
      { title: "Clean handover", body: "Typed, readable code in your GitHub, with notes on how to run and deploy it." },
    ],
    problemsTitle: "When you need a React developer",
    problems: [
      "The app slows down or freezes with real data",
      "State bugs: screens show old data until you refresh",
      "Your AI-built prototype needs to become a real product",
      "You need features added without breaking what already works",
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "Short call", body: "What you're building, what exists today and your deadline." },
      { title: "Review or plan", body: "We review your repo, or scope the new build." },
      { title: "Fixed quote or hourly", body: "Your choice. Nothing starts until you approve." },
      { title: "Build and preview", body: "You test on a preview link before anything goes live." },
    ],
    faq: [
      { question: "React or Next.js — which should I use?", answer: "Next.js is usually better for public sites and SaaS that need SEO and server rendering. Plain React with Vite is great for dashboards and tools behind a login. We'll recommend one based on your project." },
      { question: "Can you work with my existing backend?", answer: "Yes. We connect to REST or GraphQL APIs, Supabase, Firebase, Node/Express or Python backends." },
      { question: "Do you do React Native too?", answer: "Yes, we also build mobile apps with React Native and Expo." },
      { question: "How much does a React developer cost?", answer: "Small fixes can be hourly; larger builds get a written, fixed quote after a short call." },
      { question: "What time zones do you cover?", answer: `Clients anywhere. ${REACH_NOTE}` },
    ],
    work: ["ultra-windows", "moveempire", "dialogix"],
    related: [
      { label: "Hire a Next.js developer", href: "/hire-nextjs-developer" },
      { label: "Supabase developer", href: "/supabase-developer" },
      { label: "Lovable app to production", href: "/blog/lovable-app-to-production-cost" },
    ],
  },
  {
    slug: "supabase-developer",
    title: "Supabase Developer for Hire",
    description:
      "Supabase developer for hire: database design, Row Level Security, auth, edge functions, storage and fixes for Lovable, Bolt and Next.js apps built on Supabase. Fixed quote or hourly.",
    eyebrow: "Supabase development",
    h1: "A Supabase developer to set up, secure and fix your backend.",
    intro:
      "We design and fix Supabase backends: Postgres tables, Row Level Security policies, auth, storage, edge functions and webhooks, for apps built in Next.js, React, React Native, Lovable or Bolt. If your app throws 'permission denied' or 'JWT expired', we fix the cause, not just the symptom.",
    breadcrumb: "Supabase Developer",
    service: "Websites & Web Apps",
    ctaLabel: "Get a free quote",
    includedTitle: "What we do in Supabase",
    included: [
      { title: "Database design", body: "Tables, relations and indexes planned around how your app reads and writes data." },
      { title: "Row Level Security", body: "Policies so each user only sees their own data, tested for every role." },
      { title: "Auth", body: "Email, magic link and Google login, roles, and sessions that survive a refresh." },
      { title: "Edge functions and webhooks", body: "Stripe webhooks, emails, AI calls and scheduled jobs running server-side." },
      { title: "Storage", body: "Secure uploads for images and documents, with the right access rules." },
      { title: "Fixes for AI-built apps", body: "Lovable and Bolt apps with broken auth, RLS errors or missing tables, taken to production." },
    ],
    problemsTitle: "Supabase errors we fix every week",
    problems: [
      "\"new row violates row-level security policy\"",
      "\"permission denied for table\" or \"relation does not exist\"",
      "Users logged out after a refresh, or \"JWT expired\"",
      "CORS errors when calling edge functions",
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "Short call", body: "What your app does and what's broken or needed." },
      { title: "Access", body: "You invite us to your Supabase project as a team member, never sharing passwords." },
      { title: "Fixed quote or hourly", body: "Nothing starts until you approve it." },
      { title: "Fix, test, hand over", body: "Tested on every role, with notes on what changed." },
    ],
    faq: [
      { question: "Do you need my Supabase password?", answer: "No. Invite us to your organization as a team member and remove us when the work is done." },
      { question: "Can you fix an app built with Lovable or Bolt?", answer: "Yes. Most issues are Row Level Security, auth or environment variables, and we've written guides on many of them on our blog." },
      { question: "Can you migrate from Firebase to Supabase?", answer: "Yes, including data, auth users and storage files, planned so your app keeps working during the move." },
      { question: "How much does it cost?", answer: "Small fixes are often done hourly; larger builds get a written, fixed quote after a short call." },
      { question: "Where are your clients?", answer: `Anywhere. ${REACH_NOTE}` },
    ],
    work: ["herruby-app", "periscope-email", "molar-ai"],
    related: [
      { label: "Fix RLS policy error", href: "/blog/fix-new-row-violates-row-level-security-policy-supabase" },
      { label: "Fix Supabase JWT expired", href: "/blog/fix-supabase-jwt-expired" },
      { label: "Hire a Next.js developer", href: "/hire-nextjs-developer" },
    ],
  },
  {
    slug: "shopify-developer",
    title: "Hire a Shopify Developer",
    description:
      "Hire a Shopify developer for custom store design, front-end development and fixes to an existing store. See our live Shopify stores. Remote, fixed quote before work starts.",
    eyebrow: "Shopify developer",
    h1: "A Shopify developer to design, build and fix your online store.",
    intro:
      "We design and build online stores on Shopify and improve existing ones: storefront design, front-end development, product catalogue layout and fixes. You can see our work in live stores for a jewellery brand, a German sneaker boutique and a denim retailer. You get a written quote before any work starts.",
    breadcrumb: "Shopify Developer",
    service: "Shopify Stores & Development",
    ctaLabel: "Get a free quote",
    includedTitle: "What we do on Shopify",
    included: [
      { title: "Store design", body: "A storefront designed around your products and brand, with layouts you approve before building starts." },
      { title: "Front-end development", body: "The pages your customers see and use, built on Shopify and checked on phones, tablets and desktops." },
      { title: "Large and complex catalogues", body: "Collections, navigation and product pages for big ranges, many variants and made-to-order items." },
      { title: "Multi-language stores", body: "Storefront content in the language your customers use, as on our German sneaker store." },
      { title: "Fixes and improvements", body: "We take over an existing store, fix what is broken and improve how it looks and works." },
      { title: "Launch support", body: "Pre-launch checks of products, checkout and delivery settings before the store opens to customers." },
    ],
    problemsTitle: "Common Shopify problems we fix",
    problems: [
      "The store looks dated or does not match the brand",
      "Customers cannot find products in a large catalogue",
      "Product pages are unclear for items with many variants",
      "The store is awkward to use on a phone",
      "Pages feel slow to load",
      "Made-to-order or service products do not fit the standard product layout",
      "The store is not set up for customers in another language",
      "A theme change broke part of the store",
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "Short call", body: "We look at your store or plans and what you want customers to experience." },
      { title: "Fixed quote", body: "A written, itemised quote. Nothing starts until you approve it." },
      { title: "Build and preview", body: "You test the store on a preview link before anything goes live." },
      { title: "Launch and handover", body: "We help with launch checks and show your team how to manage the store." },
    ],
    faq: [
      { question: "Do you need access to my Shopify store?", answer: "For work on an existing store, you invite us as a staff user with the permissions the job needs, so you never share your password and can remove access at any time." },
      { question: "Do you build custom designs or use existing themes?", answer: "We design the storefront around your products and brand and build it on Shopify. We agree the approach with you at the planning stage." },
      { question: "Can you take over an existing Shopify store?", answer: "Yes. We review the store first, tell you honestly what state it is in, then fix the most important issues first." },
      { question: "How much does it cost to hire a Shopify developer?", answer: "It depends on the number of products, pages and features. Small fixes can be done hourly; full builds get a written, fixed quote after a short call. Our guide to ecommerce website costs explains what drives the price." },
      { question: "What time zones do you work in?", answer: `Clients anywhere. ${REACH_NOTE}` },
    ],
    work: ["aquamarise", "afew-store", "statement-denim-store", "expert-village-media"],
    related: [
      { label: "Shopify store design & development", href: "/services/shopify-development" },
      { label: "Ecommerce website cost in India", href: "/blog/ecommerce-website-cost-india" },
      { label: "Shopify store launch checklist", href: "/blog/shopify-launch-checklist-ahmedabad" },
      { label: "Hire a Next.js developer", href: "/hire-nextjs-developer" },
    ],
  },
];

export function getLocalPage(slug: string): LocalPage {
  const page = localPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Unknown local page: ${slug}`);
  return page;
}
