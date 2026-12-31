import { FairPourFeature } from "@/components/portfolio/FairPourTrailer";
import AppShowcase from "@/components/portfolio/AppShowcase";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, Cloud, Code2, Layers, Palette, Search, Smartphone, Sparkles, Workflow } from "lucide-react";
import { projects, projectsForStack, projectsForCategoryGroup, categoryGroups, stackGroups } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import {
  AgencyFAQ,
  HirePreview,
  Process,
} from "./AgencySections";
import StackExplorer from "./StackExplorer";
import { ProjectEnquiry } from "./AgencyContact";
import ServiceDirectory from "./ServiceDirectory";
import HeroSystems from "./HeroSystems";
import HomeReviews from "./HomeReviews";
import { clientReviews } from "@/data/reviews";
import s from "./agency.module.css";
import launch from "./launch-preview.module.css";

// One tile per group in the public service catalog.
const heroServices = [
  { label: "Custom software", href: "/services/saas-development", icon: Layers },
  { label: "Web & e\u2011commerce", href: "/services/web-development", icon: Code2 },
  { label: "Mobile apps", href: "/services/mobile-app-development", icon: Smartphone },
  { label: "AI agents", href: "/services/ai-services", icon: Bot },
  { label: "CRM automation", href: "/services/crm-automation", icon: Workflow },
  { label: "SEO & AI search", href: "/services/seo-services", icon: Search },
  { label: "UI/UX design", href: "/services/ui-ux-design", icon: Palette },
  { label: "Cloud & support", href: "/services/devops-deployment", icon: Cloud },
];

// Logos taken from each client's own live site; each links to its case study.
const clientLogos: { slug: string; name: string; src: string; h?: number; white?: boolean }[] = [
  { slug: "we-are-tag-group", h: 46, name: "We Are TAG Group", src: "/images/clients/we-are-tag-group.webp", white: true },
  { slug: "carsuvparts", h: 54, name: "CarSUVParts", src: "/images/clients/carsuvparts.webp" },
  { slug: "torqron", name: "Torqron", src: "/images/clients/torqron.svg" },
  { slug: "goswiftfund", h: 86, name: "GoSwiftFund", src: "/images/clients/goswiftfund.webp" },
  { slug: "periscope-email", name: "Periscope", src: "/images/clients/periscope.webp" },
  { slug: "guardremote", h: 54, name: "GuardRemote", src: "/images/clients/guardremote.webp" },
  { slug: "portland-self-defense-crm", name: "Portland Academy of Self Defense", src: "/images/clients/portland-self-defense.webp", white: true },
  { slug: "hmd", h: 44, name: "HMD", src: "/images/clients/hmd.webp" },
];

export default function AgencyHome() {
  const featured = ["firmsledger", "goswiftfund", "molar-ai", "portland-web-designing-studio"]
    .flatMap((slug) => {
      const project = projects.find((item) => item.slug === slug);
      return project?.image ? [{ ...project, image: project.image }] : [];
    });
  const stackShowcase = categoryGroups
    .map((g) => ({ name: g.name as string, list: projectsForCategoryGroup(projects, g.name) }))
    .filter((g) => g.list.length > 0);
  return (
    <div className={s.site}>
      <section className={launch.hero}>
        <div className={`${s.wrap} ${launch.heroStage}`}>
          <div className={launch.heroCopy}>
            <p className={launch.kicker}>Software, automation &amp; growth</p>
            <h1>
              <span>We build the software</span>{" "}
              <em>your business runs on.</em>
            </h1>
            <p className={launch.summary}>
              Custom platforms, customer portals, CRM automation, websites and
              mobile apps. We design, build and look after them, and help people
              find you on Google and in AI search.
            </p>
            <div data-chat-clear className={launch.heroActions}>
              <a className={launch.goldButton} href="#start-project">
                Get a free quote <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className={launch.heroSecondary} href="#featured-work">
                Explore our work <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <HeroSystems />
          <nav data-chat-clear className={launch.heroServices} aria-label="Explore Amex services">
            {heroServices.map(({ label, href, icon: Icon }) => (
              <Link key={href} className={launch.capability} href={href}><Icon size={18} aria-hidden="true" /> {label}</Link>
            ))}
          </nav>
        </div>
      </section>
      <section className={`${s.wrap} ${launch.trustBand}`} aria-labelledby="our-clients">
        <div className={launch.clientHead}>
          <h2 id="our-clients">Businesses we’ve built for</h2>
          <Link href="/portfolio">View our work <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className={`${launch.clientGrid} ${launch.revealGroup}`}>
          {clientLogos.map((client) => (
            <Link key={client.slug} href={`/portfolio/${client.slug}`} aria-label={`View ${client.name} case study`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={client.src} alt={client.name} loading="lazy"
                style={{ height: client.h ?? 36 }} className={client.white ? launch.reverseLogo : undefined} />
            </Link>
          ))}
        </div>
      </section>
      <section id="services-overview" className={`${s.section} ${launch.servicesOverview}`}>
        <div className={s.wrap}>
          <header className={`${launch.sectionIntro} ${launch.reveal}`}>
            <p className={launch.sectionLabel}><Sparkles size={15} aria-hidden="true" /> What we do</p>
            <h2>What do you want to <em>build?</em></h2>
            <p>Choose a service to see how we can help with your project.</p>
          </header>
          <ServiceDirectory compact />
          <div className={launch.sectionEnd}><Link href="/services" className={launch.heroSecondary}>See all services <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <HomeReviews reviews={clientReviews} />
      <section id="featured-work" tabIndex={-1} className={`${s.section} ${s.dark} ${launch.work}`}>
        <div className={s.wrap}>
          <header className={`${launch.sectionIntro} ${launch.reveal}`}>
            <p className={launch.sectionLabel}><Sparkles size={15} aria-hidden="true" /> Featured projects</p>
            <h2>From idea to <em>working product.</em></h2>
            <p>See the software we shipped, what it does, and the technology behind it.</p>
          </header>
          <div className={launch.workGrid}>
            {featured.map((project) => (
              <article className={`${launch.project} ${launch.reveal}`} key={project.slug}>
                <Link href={`/portfolio/${project.slug}`} className={launch.projectLink}>
                  <div className={launch.projectImage}>
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="(max-width: 760px) 88vw, 54vw"
                    />
                  </div>
                  <div className={launch.projectInfo}>
                    <p className={launch.projectType}>{project.tags.slice(0, 2).join(" · ")}</p>
                    <h3>{project.title}</h3>
                    <p className={launch.projectDescription}>{project.shortDesc}</p>
                    <dl className={launch.projectFacts}>
                      {project.results[0] && <div><dt>What we delivered</dt><dd>{project.results[0]}</dd></div>}
                      <div><dt>Technology</dt><dd>{project.technologies.slice(0, 3).join(" · ")}</dd></div>
                    </dl>
                    <span className={launch.caseLink}>View case study <ArrowUpRight size={18} aria-hidden="true" /></span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
          <div className={launch.sectionEnd}><Link href="/portfolio" className={launch.heroSecondary}>View all projects <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
          <div className="mt-20 border-t border-[#ffffff1f] pt-14">
            <div className={`${s.sectionHead} ${launch.reveal}`}>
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
      <section className={s.section} aria-labelledby="solutions-intro">
        <div className={`${s.wrap} ${s.sectionHead} ${launch.reveal}`}>
          <div>
            <p className={s.eyebrow}>Our solutions</p>
            <h2 id="solutions-intro" className={s.heading}>Try our <em>products.</em></h2>
          </div>
          <div>
            <p className={s.sectionText}>Try the apps below or explore the tools we build for sales, content and industrial discovery.</p>
            <Link href="/solutions" className={`${s.textLink} mt-3`}>Browse all seven solutions <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <FairPourFeature />
      <AppShowcase showTrailer={false} />
      <section id="technologies" tabIndex={-1} aria-labelledby="tech-heading" className={`${s.section} ${launch.technologies}`}>
        <div className={s.wrap}>
          <div className={`${s.sectionHead} ${launch.reveal}`}>
            <div>
              <p className={s.eyebrow}>Technologies we use</p>
              <h2 id="tech-heading" className={s.heading}>See the tools <em>behind our work.</em></h2>
            </div>
            <p className={s.sectionText}>Choose a group to see projects that use one or more of its tools.</p>
          </div>
          <ul className={`${launch.stacks} ${launch.revealGroup}`}>
            {stackGroups.map(({ name, match }) => {
              const count = projectsForStack(projects, name).length;
              return (
                <li key={name}>
                  <Link href={`/portfolio?stack=${encodeURIComponent(name)}#project-index`} prefetch={false}>
                    <h3>{name} <ArrowUpRight size={19} aria-hidden="true" /></h3>
                    <span>{match.join(" · ")}</span>
                    <small>View {count} {count === 1 ? "project" : "projects"}</small>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section className={`${s.section} ${launch.agencyIntro}`}>
        <div className={`${s.wrap} ${s.sectionHead} ${launch.reveal}`}>
          <div>
            <p className={s.eyebrow}>About Amex Technology</p>
            <h2 className={s.heading}>One team from <em>idea to launch.</em></h2>
          </div>
          <div>
            <p className={s.sectionText}>
              We work with founders launching new products and teams modernizing the software they already use. Our team handles design, engineering, launch, and ongoing support.
            </p>
            <Link href="/about" className={`${s.textLink} mt-3`}>Meet Amex Technology <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <HirePreview />
      <section className={s.bandSection}>
        <div className={s.wrap}>
          <div className={`${s.band} ${launch.reveal}`}>
            <h2>
              Have a project in mind?
              <br />
              <em>Let&apos;s talk it through.</em>
            </h2>
            <div>
              <p>
                Book a free discovery call. Tell us what you want to build and
                we&apos;ll tell you how we&apos;d approach it, how long it takes
                and what it costs.
              </p>
              <div className={s.actions}>
                <Link className={s.buttonLight} href="/contact#book">
                  Book a free call <ArrowUpRight size={17} />
                </Link>
                <Link className={s.bandOutline} href="/contact">
                  Get a free quote <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={s.section}>
        <div className={s.wrap}>
          <div className={`${s.sectionHead} ${launch.reveal}`}>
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
          <div className={`${s.sectionHead} ${launch.reveal}`}>
            <div>
              <p className={s.eyebrow}>From the blog</p>
              <h2 className={s.heading}>Guides from real projects.</h2>
            </div>
            <Link href="/blog" className={s.textLink}>
              Read the blog <ArrowRight size={15} />
            </Link>
          </div>
          <div className={`${s.blogGrid} ${launch.revealGroup}`}>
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
      <ProjectEnquiry />
    </div>
  );
}
