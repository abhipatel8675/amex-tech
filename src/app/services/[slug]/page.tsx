import NotaryPreview from "@/components/portfolio/NotaryPreview";
import phone from "@/components/portfolio/app-showcase.module.css";
import agencyStyles from "@/components/agency/agency.module.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/home/CTASection";
import deck from "@/components/agency/showcase.module.css";
import launch from "@/components/agency/launch-preview.module.css";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { contactServiceHref, services } from "@/data/services";
import { servicePages } from "@/data/servicePages";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";

const BASE_URL = "https://amextechnology.com";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return services.filter((s) => servicePages[s.slug]).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = servicePages[slug];
  if (!page) return {};
  const url = `${BASE_URL}/services/${slug}`;
  return {
    title: { absolute: `${page.metaTitle} | Amex Technology` },
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: `${page.metaTitle} | Amex Technology`, description: page.metaDescription, url },
    twitter: { title: `${page.metaTitle} | Amex Technology`, description: page.metaDescription },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  const page = servicePages[slug];
  if (!service || !page) notFound();

  const url = `${BASE_URL}/services/${slug}`;
  const related = page.projectSlugs
    .map((s) => projects.find((p) => p.slug === s))
    .filter((p): p is (typeof projects)[number] => Boolean(p));
  const posts = page.blogSlugs
    .map((s) => blogPosts.find((p) => p.slug === s))
    .filter((p): p is (typeof blogPosts)[number] => Boolean(p));
  const others = services.filter((s) => s.slug !== slug && servicePages[s.slug]);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: page.metaDescription,
    url,
    provider: { "@id": `${BASE_URL}/#organization` },
    areaServed: "Worldwide",
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faq.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
      { "@type": "ListItem", position: 3, name: service.title, item: url },
    ],
  };

  const showAttestBook = service.slug === "mobile-app-development";
  const capabilities = (
    <ul aria-label="Capabilities">{service.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
  );

  return (
    <div className="bg-[#f7f6f2] text-[#111111] min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <main id="main-content">
        <section className={`${agencyStyles.pageHero} ${agencyStyles.pageHeroCompact}`}>
          <div className={agencyStyles.wrap}>
            <Breadcrumb variant="inline" className={agencyStyles.crumbs} items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title }]} />
            <div className={deck.split}>
              <div>
                <p className={agencyStyles.eyebrow}>{service.title}</p>
                <h1>{page.h1}</h1>
                <p className={agencyStyles.intro}>{page.intro[0]}</p>
                <div className={agencyStyles.actions}>
                  <Link href={contactServiceHref(service.title)} className={agencyStyles.button}>
                    {page.ctaLabel ?? "Get a free quote"} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link href="#deliverables" className={agencyStyles.outline}>What&apos;s included</Link>
                </div>
                {showAttestBook && <div className={deck.appSkills}>{capabilities}</div>}
              </div>
              {showAttestBook ? (
                <figure className={deck.attest}>
                  <figcaption><strong>AttestBook</strong>Preview · Sample data</figcaption>
                  <div className={phone.phone}>
                    <div className={phone.phoneTop} aria-hidden="true"><span /></div>
                    <div className={`${phone.screen} ${deck.journalScreen}`}><NotaryPreview /></div>
                    <div className={phone.phoneBottom} aria-hidden="true"><span /></div>
                  </div>
                </figure>
              ) : (
                <div className={deck.detailVisual}>
                  {service.image && <Image src={service.image} alt="" width={720} height={440} sizes="(max-width: 800px) 90vw, 44vw" />}
                  <div>
                    <p>Capabilities</p>
                    {capabilities}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <div className={deck.detailBar}>
          <nav className={agencyStyles.wrap} aria-label="On this page">
            <Link href="#deliverables">What&apos;s included</Link>
            <Link href="#process">How we work</Link>
            {related.length > 0 && <Link href="#related-work">Related work</Link>}
            <Link href="#service-questions">Questions</Link>
          </nav>
        </div>
        {page.intro.length > 1 && (
          <div className="max-w-5xl mx-auto px-6 py-9 space-y-4">
            {page.intro.slice(1).map((paragraph) => <p className="max-w-3xl text-lg" key={paragraph}>{paragraph}</p>)}
          </div>
        )}

        <section id="deliverables" className={`${deck.detailBand} ${deck.index}`}>
          <div className={agencyStyles.wrap}>
            <h2 className="text-3xl font-bold md:text-4xl mb-6">What&apos;s included</h2>
            <div className={deck.deliverables}>
              {page.deliverables.map((item) => (
                <article className={launch.reveal} key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold mb-6">Who it&apos;s for</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {page.whoFor.map((w) => (
              <li key={w} className="flex gap-3 text-[#111111] leading-relaxed">
                <Check className="w-5 h-5 mt-0.5 shrink-0 text-[#7a5807]" aria-hidden />
                {w}
              </li>
            ))}
          </ul>
        </section>

        <section id="process" className={`pb-12 max-w-5xl mx-auto px-6 ${deck.index}`}>
          <h2 className="text-2xl font-bold mb-6">How we work</h2>
          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {page.process.map((step, i) => (
              <li key={step.title} className="p-6 rounded-2xl border border-[#dadcd1] bg-[#f7f6f2]">
                <span className="text-sm font-semibold text-[#7A5807]">Step {i + 1}</span>
                <h3 className="text-lg font-semibold mt-2 mb-2">{step.title}</h3>
                <p className="text-[#111111] leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="text-[#111111] mt-6 leading-relaxed">
            We work with clients around the world, agreeing meeting times that suit your time zone.{" "}
            <Link href="/web-and-ai-development" className="font-semibold text-[#7A5807] hover:underline">
              How we work with clients worldwide
            </Link>
            .
          </p>
        </section>

        {related.length > 0 && (
          <section id="related-work" className={`pb-12 max-w-5xl mx-auto px-6 ${deck.index}`}>
            <h2 className="text-2xl font-bold mb-6">{page.relatedWorkLabel ?? "Related work"}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/portfolio/${p.slug}`}
                  className="group rounded-2xl border border-[#dadcd1] bg-white overflow-hidden hover:border-[#c9cbbf] transition-colors"
                >
                  {p.image && (
                    <div className="relative aspect-[16/10] bg-[#efeee6]">
                      <Image src={p.image} alt={`${p.title} project`} fill sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </div>
                  )}
                  <div className="p-5">
                    <p className="font-semibold group-hover:text-[#7A5807] transition-colors">{p.title}</p>
                    <p className="text-sm text-[#111111] mt-1 leading-relaxed">{p.shortDesc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section id="service-questions" className={`pb-12 max-w-5xl mx-auto px-6 ${deck.index} ${deck.faq}`}>
          <h2 className="text-2xl font-bold mb-6">Questions</h2>
          {page.faq.map((q) => (
            <details key={q.question}>
              <summary>{q.question}</summary>
              <p>{q.answer}</p>
            </details>
          ))}
        </section>

        {posts.length > 0 && (
          <section className="pb-12 max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-bold mb-6">Guides from our blog</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group p-5 rounded-xl border border-[#dadcd1] bg-[#f7f6f2] hover:border-[#c9cbbf] hover:bg-[#efeee6] transition-all duration-200"
                >
                  <p className="font-semibold text-[#111111] group-hover:text-[#7A5807] transition-colors leading-snug">{post.title}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="pb-20 max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold mb-6">Other services</h2>
          <div className="flex flex-wrap gap-2">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="inline-flex min-h-11 items-center text-sm font-medium text-[#111111] border border-[#dadcd1] bg-white px-4 py-2 rounded-xl hover:border-[#9a722a] hover:text-[#7A5807] transition-colors"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </section>

        {slug === "ai-services" && (
          <section className="pb-12 max-w-5xl mx-auto px-6">
            <Link
              href="/ai-operations-agent"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#7a5807] hover:underline"
            >
              AI Assistant for your business
              <span aria-hidden="true">→</span>
            </Link>
          </section>
        )}

        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
