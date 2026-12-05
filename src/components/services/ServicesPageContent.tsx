import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  AiAgentFeature,
  HirePreview,
  Process,
} from "@/components/agency/AgencySections";
import ShowcaseDeck from "@/components/agency/ShowcaseDeck";
import deck from "@/components/agency/showcase.module.css";
import { services } from "@/data/services";
import ServiceShowcase from "@/components/agency/ServiceShowcase";
import launch from "@/components/agency/launch-preview.module.css";
import s from "@/components/agency/agency.module.css";
const serviceCards = ["ai-services", "web-development", "mobile-app-development", "crm-automation"]
  .flatMap((slug) => services.filter((service) => service.slug === slug))
  .map((service) => ({
    title: service.title,
    description: service.shortDesc,
    details: service.technologies.slice(0, 3),
    href: `/services/${service.slug}`,
  }));

export default function ServicesPageContent() {
  return (
    <div className={s.site}>
      <section className={s.pageHero}>
        <div className={`${s.wrap} ${deck.split}`}>
          <div>
          <p className={s.eyebrow}>Development services</p>
          <h1>
            Build the right software.
            <br />
            <em>Make it fit your business.</em>
          </h1>
          <p className={s.intro}>
            We bring design, development, AI, and online marketing together
            in one team to help you build useful products and reach more
            customers.
          </p>
          <div className={s.actions}>
            <Link href="#services-overview" className={s.button}>
              Browse all services <ArrowUpRight size={17} />
            </Link>
          </div>
          </div>
          <ShowcaseDeck label="Explore services" cards={serviceCards} />
        </div>
      </section>
      <section id="services-overview" className={`${s.section} ${launch.servicesOverview}`}>
        <div className={s.wrap}>
          <ServiceShowcase full />
        </div>
      </section>
      <section id="ai-demo" className={`${s.section} ${deck.index}`}>
        <div className={s.wrap}>
          <AiAgentFeature />
        </div>
      </section>
      <HirePreview />
      <section className={s.section} style={{ background: "#eeeee4" }}>
        <div className={s.wrap}>
          <p className={s.eyebrow}>How we work</p>
          <h2 className={s.heading}>
            Good process.
            <br />
            <em>Better outcomes.</em>
          </h2>
          <Process />
        </div>
      </section>
    </div>
  );
}
