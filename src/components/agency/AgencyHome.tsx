import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, projectsForCategoryGroup, categoryGroups } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import {
  AgencyCTA,
  AgencyFAQ,
  HirePreview,
  Process,
  ServiceGrid,
} from "./AgencySections";
import StackExplorer from "./StackExplorer";
import HeroSlider from "./HeroSlider";
import HomeReviews from "./HomeReviews";
import { clientReviews } from "@/data/reviews";
import { CALENDLY_URL } from "@/data/company";
import s from "./agency.module.css";

// Logos taken from each client's own live site; each links to its case study.
const clientLogos: { slug: string; name: string; src: string; h?: number; white?: boolean }[] = [
  { slug: "we-are-tag-group", h: 46, name: "We Are TAG Group", src: "/images/clients/we-are-tag-group.webp", white: true },
  { slug: "carsuvparts", h: 54, name: "CarSUVParts", src: "/images/clients/carsuvparts.webp" },
  { slug: "torqron", name: "Torqron", src: "/images/clients/torqron.svg" },
  { slug: "goswiftfund", h: 72, name: "GoSwiftFund", src: "/images/clients/goswiftfund.webp" },
  { slug: "periscope-email", name: "Periscope", src: "/images/clients/periscope.webp" },
  { slug: "guardremote", h: 54, name: "GuardRemote", src: "/images/clients/guardremote.webp" },
  { slug: "portland-self-defense-crm", name: "Portland Academy of Self Defense", src: "/images/clients/portland-self-defense.webp", white: true },
  { slug: "hmd", h: 44, name: "HMD", src: "/images/clients/hmd.webp" },
];

export default function AgencyHome() {
  const featured = ["portland-web-designing-studio", "goswiftfund", "island-traffic-defense", "molar-ai"]
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p?.image));
  const heroSlides = ["firmsledger", ...featured.map((p) => p.slug)]
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p?.image))
    .map((p) => ({ src: p.image as string, alt: `${p.title}, a project we built` }));
  const stackShowcase =categoryGroups
    .map((g) => ({ name: g.name as string, list: projectsForCategoryGroup(projects, g.name) }))
    .filter((g) => g.list.length > 0);
  return (
    <div className={s.site}>
      <section className={s.hero}>
        <div className={s.wrap}>
          <div className={s.heroGrid}>
            <div>
              <h1>
                Websites, apps and AI tools
                <br />
                <em>that bring in business.</em>
              </h1>
              <p className={s.intro}>
                Amex Technology designs and builds websites, web apps, mobile
                apps and AI automations, then helps customers find them on
                Google and in AI search. We work with businesses around the
                world.
              </p>
              <div className={s.actions}>
                <Link className={s.button} href="/contact">
                  Get a free quote <ArrowUpRight size={17} />
                </Link>
                <Link className={s.outline} href="/portfolio">
                  See our work <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className={s.heroVisual}>
              <HeroSlider slides={heroSlides} />
            </div>
          </div>
        </div>
        <div className={s.trust}>
          <p className={s.trustLabel}>Businesses we&apos;ve built for</p>
          <div className={s.marquee}>
            <div className={s.marqueeTrack}>
              {[0, 1, 2, 3].map((copy) =>
                clientLogos.map((c) => (
                  <Link
                    key={`${copy}-${c.slug}`}
                    href={`/portfolio/${c.slug}`}
                    className={s.logo}
                    aria-hidden={copy > 0}
                    tabIndex={copy > 0 ? -1 : undefined}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.src}
                      alt={copy > 0 ? "" : `${c.name} logo`}
                      height={c.h ?? 40}
                      style={c.h ? { height: c.h } : undefined}
                      className={c.white ? s.logoWhite : undefined}
                      loading="lazy"
                    />
                  </Link>
                )),
              )}
            </div>
          </div>
        </div>
      </section>
      <section className={s.section}>
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>Services</p>
              <h2 className={s.heading}>
                What we build
                <br />
                <em>for your business.</em>
              </h2>
            </div>
            <div>
              <p className={s.sectionText}>
                Websites, SEO, AI automation, apps and CRM work, planned and
                built by one team, so nothing gets lost between vendors.
              </p>
              <Link href="/services" className={`${s.textLink} mt-3`}>
                Discover all services <ArrowRight size={15} />
              </Link>
            </div>
          </div>
          <ServiceGrid />
        </div>
      </section>
      <section className={`${s.section} ${s.dark}`}>
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <h2 className={s.heading}>
              Work we&apos;ve shipped
              <br />
              <em>for real clients.</em>
            </h2>
            <Link href="/portfolio" className={s.textLink}>
              View all projects <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className={s.showcase}>
            {featured.map((p) => (
              <Link href={`/portfolio/${p.slug}`} className={s.showcaseCard} key={p.slug}>
                <span className={s.showcaseImage}>
                  <Image
                    src={p.image!}
                    alt={`${p.title} website on laptop and phone`}
                    fill
                    sizes="(max-width: 900px) 100vw, 58vw"
                  />
                </span>
                <span className={s.showcaseMeta}>
                  <span className={s.showcaseText}>
                    <span className={s.showcaseKind}>{p.tags.slice(0, 2).join(", ")}</span>
                    <h3>{p.title}</h3>
                    <span className={s.showcaseDesc}>{p.shortDesc}</span>
                    <span className={s.showcaseStack}>
                      {p.technologies.slice(0, 3).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </span>
                  </span>
                  <span className={s.showcaseArrow} aria-hidden="true">
                    <ArrowUpRight size={19} />
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-20 border-t border-[#ffffff1f] pt-14">
            <div className={s.sectionHead}>
              <h2 className={s.heading}>
                Pick a service.
                <br />
                <em>See what we&apos;ve built.</em>
              </h2>
              <p className={s.sectionText}>
                Every project below was delivered by our team. Choose a
                service to see the matching projects.
              </p>
            </div>
            <StackExplorer
              groups={stackShowcase.map(({ name, list }) => ({
                name,
                projects: list.map((p) => ({ slug: p.slug, title: p.title, image: p.image })),
              }))}
            />
          </div>
        </div>
      </section>
      <HirePreview />
      <section className={s.bandSection}>
        <div className={s.wrap}>
          <div className={s.band}>
            <h2>
              Have a project in mind?
              <br />
              <em>Let&apos;s talk it through.</em>
            </h2>
            <div>
              <p>
                Book a free 15-minute call. Tell us what you want to build and
                we&apos;ll tell you how we&apos;d approach it, how long it takes
                and what it costs.
              </p>
              <div className={s.actions}>
                <a className={s.buttonLight} href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                  Book a free call <ArrowUpRight size={17} />
                </a>
                <Link className={s.bandOutline} href="/contact">
                  Get a free quote <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <HomeReviews reviews={clientReviews} />
      <section className={s.section}>
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>How a project works</p>
              <h2 className={s.heading}>
                Four steps.
                <br />
                <em>No surprises.</em>
              </h2>
            </div>
            <p className={s.sectionText}>
              You get a written quote and plan first, then regular previews
              while we build, and help after launch.
            </p>
          </div>
          <Process />
        </div>
      </section>
      <section className={`${s.section} border-t border-[#dadcd1]`}>
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>From the blog</p>
              <h2 className={s.heading}>Guides from real projects.</h2>
            </div>
            <Link href="/blog" className={s.textLink}>
              Read the blog <ArrowRight size={15} />
            </Link>
          </div>
          <div className={s.blogGrid}>
            {[...blogPosts]
              .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
              .slice(0, 3)
              .map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={s.article}
              >
                {post.image && (
                  <div className={s.articleImage}>
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 900px) 100vw, 33vw"
                      style={{ objectFit: "cover", objectPosition: post.imagePosition }}
                    />
                  </div>
                )}
                <small>{post.category}</small>
                <h3>{post.title}</h3>
                <span className={`${s.textLink} mt-4`}>
                  Read article <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <AgencyFAQ />
      <AgencyCTA />
    </div>
  );
}
