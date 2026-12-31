import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bell, CalendarDays, ChartNoAxesColumn, ClipboardCheck, Play } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { IPO_SKY_PLAY_URL } from "@/data/apps";

const title = "IPO Sky – India IPO Calendar, GMP & Allotment App";
const description = "Track Indian Mainboard and SME IPOs on Android. View the IPO calendar, price bands, grey market premium, reminders, and official registrar allotment links.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/ipo-sky" },
  openGraph: {
    type: "website",
    title,
    description,
    url: "/ipo-sky",
    images: [{ url: "/images/app-showcase/ipo-sky.webp", width: 540, height: 960, alt: "IPO Sky Android app screens" }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/images/app-showcase/ipo-sky-logo.webp"],
  },
};

const features = [
  { icon: CalendarDays, title: "Plan around IPO dates", description: "Browse current, upcoming, and past Mainboard and SME IPOs. See opening, closing, allotment, and listing dates in one calendar." },
  { icon: ChartNoAxesColumn, title: "Review each offer", description: "See the price band, lot size, issue size, company financials, and grey market premium (GMP). Check subscription information where available." },
  { icon: Bell, title: "Save IPOs and set reminders", description: "Build a watchlist and get reminders for opening day, the application deadline, allotment, and listing." },
  { icon: ClipboardCheck, title: "Go to the official registrar", description: "Open the registrar’s website to check allotment. Use the app’s calculators to explore lot costs and potential listing outcomes." },
];

const pageWidth = "mx-auto w-[min(1120px,calc(100%-32px))] sm:w-[min(1120px,calc(100%-64px))]";
const downloadClass = "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#ebc689] px-5 py-3 text-sm font-semibold text-[#21190d] hover:bg-[#f6d9a6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ebc689]";

export default function IpoSkyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="bg-[#171411] pt-28 pb-14 text-[#f7f3eb] sm:pt-36 sm:pb-20">
          <div className={`${pageWidth} grid items-center gap-9 md:grid-cols-[minmax(0,1.05fr)_minmax(0,.75fr)] md:gap-16`}>
            <div>
              <Image src="/images/app-showcase/ipo-sky-logo.webp" alt="" width={60} height={60} className="mb-4 h-[60px] w-[60px] rounded-xl bg-white object-contain p-1" />
              <p className="mb-3 text-sm font-medium text-[#ebc689]">An Android app by Amex Technology</p>
              <h1 className="text-5xl font-semibold leading-none tracking-tight sm:text-7xl">IPO Sky</h1>
              <p className="mt-4 text-2xl font-semibold leading-tight sm:text-3xl">Track Indian IPOs from opening day to listing.</p>
              <p className="mt-4 max-w-xl leading-7 text-[#e7dac6]">Follow Mainboard and SME offers, review IPO details and grey market premiums, and find the official registrar when allotment opens.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a className={downloadClass} href={IPO_SKY_PLAY_URL}><Play size={17} aria-hidden="true" /> Get it on Google Play <ArrowUpRight size={17} aria-hidden="true" /></a>
                <Link href="/#mobile-portfolio" className="inline-flex min-h-12 items-center rounded-lg border border-[#a78656] px-4 py-3 text-sm font-semibold text-[#f8deb4] hover:bg-white/10">Try the browser demo</Link>
              </div>
            </div>
            <Image src="/images/app-showcase/ipo-sky.webp" alt="IPO Sky app preview showing the IPO list and offer information" width={540} height={960} sizes="(max-width: 768px) 260px, 310px" className="mx-auto h-auto w-full max-w-[260px] rounded-2xl border border-[#8e7049] md:max-w-[310px]" />
          </div>
        </section>

        <section className="bg-[#f7f5ef] py-12 text-[#211d18] sm:py-20" aria-labelledby="ipo-sky-features">
          <div className={pageWidth}>
            <h2 id="ipo-sky-features" className="mb-6 text-3xl font-semibold tracking-tight sm:text-5xl">What you can do with IPO Sky</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {features.map(({ icon: Icon, title, description }) => (
                <article key={title} className="rounded-xl border border-[#d7c8ad] bg-white p-5 sm:p-7">
                  <Icon className="mb-4 text-[#825913]" size={24} aria-hidden="true" />
                  <h3 className="mb-2 text-xl font-semibold">{title}</h3>
                  <p className="leading-7 text-[#51473b]">{description}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-6 text-[#51473b]">IPO Sky is for information only. Grey market premiums are unofficial and can change quickly. Review the official prospectus and use your broker or bank for applications.</p>
            <a className="mt-2 inline-flex min-h-11 items-center font-medium text-[#704a0f] underline underline-offset-4" href="mailto:contact@amextechnology.com">IPO Sky support</a>
          </div>
        </section>

        <section className="bg-[#272017] py-10 text-[#f7f3eb] sm:py-14">
          <div className={`${pageWidth} flex flex-wrap items-center justify-between gap-5`}>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Building an app for your business?</h2>
              <p className="mt-2 max-w-xl leading-7 text-[#e7dac6]">IPO Sky is an Amex Technology product. See how we design, build, and launch mobile apps for clients.</p>
            </div>
            <Link className={downloadClass} href="/services/mobile-app-development">Mobile app development <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
