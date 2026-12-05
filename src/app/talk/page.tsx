import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ProjectEnquiry } from "@/components/agency/AgencyContact";
import ShowcaseDeck from "@/components/agency/ShowcaseDeck";
import s from "@/components/agency/agency.module.css";
import deck from "@/components/agency/showcase.module.css";
import { WHATSAPP_BUSINESS_URL } from "@/data/company";

export const metadata: Metadata = {
  title: "Talk to Amex Technology",
  description: "Tell Amex Technology about your web app, mobile app, or automation project. Start a WhatsApp conversation or book a free discovery call.",
  alternates: { canonical: "https://amextechnology.com/talk" },
};

const offers = [
  { title: "Web apps & websites", description: "Build a customer portal, launch an MVP, or redesign a business website.", href: "/services/web-development" },
  { title: "Mobile apps", description: "Design, build, and prepare your iOS and Android app for release.", href: "/services/mobile-app-development" },
  { title: "AI & automation", description: "Connect your business tools and automate common enquiries and repetitive work.", href: "/services/ai-services" },
];

export default function TalkPage() {
  const chat = new URL(WHATSAPP_BUSINESS_URL);
  chat.searchParams.set("text", "Hi Amex Technology, I found your Talk to Amex page and would like to discuss a project.");
  return (
    <div className={s.site}>
      <Navbar />
      <main id="main-content">
        <section className={s.pageHero}>
          <div className={`${s.wrap} ${deck.split}`}>
            <div>
              <p className={s.eyebrow}>Talk to Amex Technology</p>
              <h1>Tell us what you&apos;re <em>building.</em></h1>
              <p className={s.intro}>Send us a short message about your project. We&apos;ll help you work out the scope and the next step.</p>
              <div className={s.actions}>
                <a href={chat.href} className={s.button} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={18} aria-hidden="true" /> Start a WhatsApp chat
                </a>
                <Link href="/contact#book" className={s.outline}>
                  Book a free call <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <ShowcaseDeck label="Services you can ask about" cards={offers} />
          </div>
        </section>
        <ProjectEnquiry />
      </main>
      <Footer />
    </div>
  );
}
