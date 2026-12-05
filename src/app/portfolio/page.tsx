import AppShowcase from "@/components/portfolio/AppShowcase";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import ShowcaseDeck from "@/components/agency/ShowcaseDeck";
import deck from "@/components/agency/showcase.module.css";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProjectGrid from "@/components/portfolio/ProjectGrid";
import { AgencyCTA } from "@/components/agency/AgencySections";
import s from "@/components/agency/agency.module.css";
import type { Project } from "@/data/projects";
import { getProjects } from "@/lib/portfolio/data";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Our Work: Client Projects",
  description:
    "Real projects from Amex Technology: websites, web apps, mobile apps and AI products, with the problem, solution and results for each.",
  alternates: {
    canonical: "https://amextechnology.com/portfolio",
  },
  openGraph: {
    title: "Our Work: Client Projects | Amex Technology",
    description:
      "Real projects from Amex Technology: websites, web apps, mobile apps and AI products, with the problem, solution and results for each.",
    url: "https://amextechnology.com/portfolio",
  },
  twitter: {
    title: "Our Work: Client Projects | Amex Technology",
    description:
      "Real projects from Amex Technology: websites, web apps, mobile apps and AI products, with the problem, solution and results for each.",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://amextechnology.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Portfolio",
      item: "https://amextechnology.com/portfolio",
    },
  ],
};

const collectionSchema = (projects: Project[]) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Portfolio — Client Case Studies",
  url: "https://amextechnology.com/portfolio",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `https://amextechnology.com/portfolio/${p.slug}`,
      name: p.title,
    })),
  },
});

export default async function PortfolioPage() {
  const projects = await getProjects();
  const featured = ["firmsledger", "goswiftfund", "molar-ai"]
    .flatMap((slug) => projects.filter((project) => project.slug === slug))
    .map((project) => ({
      title: project.title,
      description: project.shortDesc,
      image: project.image,
      href: `/portfolio/${project.slug}`,
      linkLabel: "View case study",
    }));
  return (
    <div className="bg-[#f7f6f2] text-[#111111] min-h-screen antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema(projects)),
        }}
      />
      <Navbar />
      <main id="main-content" className={s.site}>
        <section className={s.pageHero}>
          <div className={`${s.wrap} ${deck.split}`}>
            <div>
              <p className={s.eyebrow}>Portfolio</p>
              <h1>Products we&apos;ve <em>put to work.</em></h1>
              <p className={s.intro}>Explore what we built, who it serves, and the results behind each release.</p>
              <div className={s.actions}>
                <Link className={s.button} href="#project-index">Browse the portfolio <ArrowDown size={17} aria-hidden="true" /></Link>
              </div>
            </div>
            <ShowcaseDeck label="Featured projects" cards={featured} />
          </div>
        </section>
        <AppShowcase />
        <section id="project-index" className={`${s.section} ${deck.index}`}>
          <div className={s.wrap}>
            <ProjectGrid projects={projects} />
          </div>
        </section>
        <AgencyCTA />
      </main>
      <Footer />
    </div>
  );
}
