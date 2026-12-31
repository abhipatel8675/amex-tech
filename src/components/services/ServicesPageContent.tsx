import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  AiAgentFeature,
  HirePreview,
  Process,
} from "@/components/agency/AgencySections";
import ServiceDirectory from "@/components/agency/ServiceDirectory";
import deck from "@/components/agency/showcase.module.css";
import ServiceShowcase from "@/components/agency/ServiceShowcase";
import launch from "@/components/agency/launch-preview.module.css";
import s from "@/components/agency/agency.module.css";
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
          <div className="border border-[#856a49] bg-[#1c1813] text-[#f6f0e5] rounded-2xl p-6 sm:p-8"><h2 className="text-2xl font-semibold">A complete engineering team</h2><p className="mt-3">From AI strategy and software development to design, growth and ongoing support.</p><Link href="#services-overview" className={`${s.textLink} mt-4`}>Explore eight service categories <ArrowUpRight size={16}/></Link><Link href="/solutions" className={`${s.textLink} mt-4`}>See our product showcases <ArrowUpRight size={16}/></Link></div>
        </div>
      </section>
      <section id="services-overview" className={`${s.section} ${launch.servicesOverview}`}>
        <div className={s.wrap}>
          <header className={launch.sectionIntro}><p className={launch.sectionLabel}>Service categories</p><h2>Find the <em>right capability.</em></h2></header><ServiceDirectory/><header className={`${launch.sectionIntro} mt-14`}><p className={launch.sectionLabel}>Service details</p><h2>Explore each service.</h2></header><ServiceShowcase full />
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
