import agencyStyles from "@/components/agency/agency.module.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/home/CTASection";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { blogPosts } from "@/data/blog";
import { services } from "@/data/services";
import BlogPostContent from "@/components/blog/BlogPostContent";
import TableOfContents from "@/components/blog/TableOfContents";
import FixItCTA from "@/components/blog/FixItCTA";
import { servicePages } from "@/data/servicePages";
import AppCheckerCTA from "@/components/blog/AppCheckerCTA";
import { getFixTopic } from "@/data/fixOffer";
import { ArrowLeft, Clock, Tag } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found", robots: { index: false, follow: false } };
  const fallbackDescription = post.excerpt.slice(0, 155) + (post.excerpt.length > 155 ? "…" : "");
  const title = post.metaTitle ?? post.title;
  const description = post.metaDescription ?? fallbackDescription;
  const authors = [{ name: post.author?.name ?? "Amex Technology" }];
  return {
    title: { absolute: title },
    description,
    keywords: post.keywords,
    authors,
    alternates: {
      canonical: `https://amextechnology.com/blog/${slug}`,
    },
    openGraph: {
      title: `${title} | Amex Technology`,
      description,
      url: `https://amextechnology.com/blog/${slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: authors.map((a) => a.name),
      tags: post.tags,
      section: post.category,
    },
    twitter: {
      title: `${title} | Amex Technology`,
      description,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  const fixTopic = getFixTopic(post);
  const { html: contentHtml, toc } = markdownToHtml(post.content);

  const wordCount = post.content.split(/\s+/).length;
  const readingMinutes = Math.max(1, Math.round(wordCount / 200));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    image: post.image ?? `https://amextechnology.com/blog/${slug}/opengraph-image`,
    keywords: (post.keywords ?? post.tags).join(", "),
    wordCount,
    author: post.author
      ? {
          "@type": "Person",
          name: post.author.name,
          url: post.author.url,
        }
      : {
          "@type": "Organization",
          name: "Amex Technology",
          url: "https://amextechnology.com",
        },
    publisher: {
      "@type": "Organization",
      name: "Amex Technology",
      logo: {
        "@type": "ImageObject",
        url: "https://amextechnology.com/images/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://amextechnology.com/blog/${slug}`,
    },
  };

  const faqSchema = post.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((q) => ({
          "@type": "Question",
          name: q.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: q.answer,
          },
        })),
      }
    : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://amextechnology.com" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://amextechnology.com/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: `https://amextechnology.com/blog/${slug}` },
    ],
  };

  return (
    <div className="bg-[#f7f6f2] text-[#111111] min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      <Navbar />
      <main id="main-content">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />

        {/* Hero */}
        <section className={agencyStyles.editorialHeader}>
          <div className="max-w-7xl mx-auto px-6">
            <Link
              href="/blog"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm text-[#111111] hover:text-[#111111] transition-colors mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-sm text-[#111111] bg-[#efeee6] border border-[#dadcd1] px-3 py-1 rounded-lg">
                {post.category}
              </span>
              <span className="text-sm text-[#111111] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> {readingMinutes} min read
              </span>
              <time className="text-sm text-[#111111]" dateTime={post.publishedAt}>
                {new Date(post.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </time>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">{post.title}</h1>
            <p className="text-[#111111] text-xl leading-8 mb-5">{post.excerpt}</p>
            {post.author?.name === "Abhi Patel" ? (
              <p className="text-sm text-[#111111]">
                By{" "}
                <Link
                  href={post.author.url?.replace("https://amextechnology.com", "") || "/about"}
                  className="font-semibold text-[#111111] underline-offset-2 hover:text-[#7a5807] hover:underline"
                >
                  {post.author.name}
                </Link>
                , founder of Amex Technology
              </p>
            ) : (
              <p className="text-sm text-[#111111]">By the <strong className="text-[#111111]">Amex Technology</strong> Team</p>
            )}
          </div>
        </section>

        {/* Article content */}
        <article className="pb-24 max-w-7xl mx-auto px-6">
          {post.image && (
            <div className="w-full rounded-2xl border border-[#dadcd1] overflow-hidden mb-12 relative">
              <div className="relative w-full" style={{ aspectRatio: "16/9", minHeight: 320 }}>
                <Image
                  src={post.image}
                  alt={`${post.title} — guide by Amex Technology`}
                  fill
                  quality={95}
                  className={`object-cover ${post.imagePosition ?? "object-center"}`}
                  sizes="(max-width: 768px) 100vw, 1280px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </div>
          )}

          <TableOfContents items={toc} />

          <FixItCTA topic={fixTopic} source={post.slug} variant="inline" />

          <BlogPostContent html={contentHtml} />

          {fixTopic !== "domain & DNS" && fixTopic !== "email" && <AppCheckerCTA topic={fixTopic} source={post.slug} />}

            {/* Related Services */}
            {getRelatedServices(post.tags, post.category).length > 0 && (
              <div className="mt-14 pt-8 border-t border-[#dadcd1]">
                <h3 className="text-sm font-semibold text-[#111111] uppercase tracking-wider mb-5">
                  Related Services
                </h3>
                <div className="flex flex-wrap gap-3">
                  {getRelatedServices(post.tags, post.category).map((svc) => (
                    <Link
                      key={svc.href}
                      href={svc.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7A5807] hover:text-[#5A4105] border border-[#9a722a]/30 px-3.5 py-1.5 rounded-lg transition-colors bg-[#9a722a]/[0.05] hover:bg-[#9a722a]/[0.1]"
                    >
                      {svc.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-[#dadcd1]">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 text-sm text-[#111111] bg-[#efeee6] border border-[#dadcd1] px-3 py-1 rounded-lg"
                >
                  <Tag className="w-3.5 h-3.5" /> {tag}
                </span>
              ))}
            </div>

            {/* CTA block */}
            <FixItCTA topic={fixTopic} source={post.slug} variant="full" />

          {/* Related posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-14">
              <h3 className="text-sm font-semibold text-[#111111] uppercase tracking-wider mb-6">
                Related Articles
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group p-5 rounded-xl border border-[#dadcd1] bg-[#f7f6f2] hover:border-[#c9cbbf] hover:bg-[#efeee6] transition-all duration-200"
                  >
                    <p className="text-base font-semibold text-[#111111] group-hover:text-[#7A5807] transition-colors mb-2 leading-snug">
                      {related.title}
                    </p>
                    <p className="text-sm text-[#111111] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> {related.readTime}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

type ServiceLink = { label: string; href: string };

function getRelatedServices(tags: string[], category: string): ServiceLink[] {
  const link = (slug: string): ServiceLink => {
    const svc = services.find((s) => s.slug === slug);
    return {
      label: svc?.title ?? "Our Services",
      href: servicePages[slug] ? `/services/${slug}` : `/services#${slug}`,
    };
  };
  // Hire-by-skill landing pages, matched on the post's tags.
  const supabaseDev = { label: "Hire a Supabase developer", href: "/supabase-developer" };
  const nextjsDev = { label: "Hire a Next.js developer", href: "/hire-nextjs-developer" };
  const reactDev = { label: "Hire a React developer", href: "/hire-react-developer" };
  const skillMap: Record<string, ServiceLink> = {
    Supabase: supabaseDev,
    Postgres: supabaseDev,
    PostgreSQL: supabaseDev,
    RLS: supabaseDev,
    "Row-Level Security": supabaseDev,
    "Next.js": nextjsDev,
    Lovable: reactDev,
    "Bolt.new": reactDev,
    Firebase: reactDev,
    Firestore: reactDev,
  };
  const serviceMap: Record<string, ServiceLink> = {
    "Next.js": link("web-development"),
    React: link("web-development"),
    Frontend: link("web-development"),
    API: link("web-development"),
    Email: link("web-development"),
    SaaS: link("saas-development"),
    Supabase: link("saas-development"),
    Lovable: link("saas-development"),
    Bolt: link("saas-development"),
    Replit: link("saas-development"),
    "CI/CD": link("devops-deployment"),
    DevOps: link("devops-deployment"),
    Vercel: link("devops-deployment"),
    Cloudflare: link("devops-deployment"),
    DNS: link("devops-deployment"),
    Deployment: link("devops-deployment"),
    "Mobile App": link("mobile-app-development"),
    SEO: link("seo-services"),
    CRM: link("crm-automation"),
    Automation: link("crm-automation"),
  };

  const seen = new Set<string>();
  const results: ServiceLink[] = [];

  for (const tag of tags) {
    const skill = skillMap[tag];
    if (skill && !seen.has(skill.href)) {
      seen.add(skill.href);
      results.push(skill);
    }
  }
  for (const tag of tags) {
    const svc = serviceMap[tag];
    if (svc && !seen.has(svc.href)) {
      seen.add(svc.href);
      results.push(svc);
    }
  }

  if (!results.some((r) => r.href.startsWith("/services"))) {
    results.push(link(category === "DevOps" ? "devops-deployment" : "web-development"));
  }

  return results.slice(0, 4);
}

type TocItem = { id: string; text: string };

// Heading text may already contain inline HTML (bold, code, links): strip it for the label and the id.
function headingText(inner: string): string {
  return inner
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/[\s-]+/g, "-")
      .slice(0, 80)
      .replace(/-+$/, "") || "section"
  );
}

function markdownToHtml(markdown: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const usedIds = new Map<string, number>();
  const uniqueId = (text: string) => {
    const base = slugify(text);
    const n = usedIds.get(base) ?? 0;
    usedIds.set(base, n + 1);
    return n === 0 ? base : `${base}-${n + 1}`;
  };

  const codeBlocks: string[] = [];

  // Protect fenced code blocks — extract them so inner lines aren't mangled
  let html = markdown.trim().replace(/```(?:\w+)?\n([\s\S]*?)```/g, (_m, code) => {
    const idx = codeBlocks.length;
    const escaped = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    codeBlocks.push(`<pre><code>${escaped}</code></pre>`);
    return `\n\n__CB_${idx}__\n\n`;
  });

  // Block images — convert before inline link processing so they don't get wrapped in <p>
  html = html.replace(/^!\[([^\]]*)\]\(([^)]+)\)$/gm, (_m, alt, src) => {
    return `<figure class="blog-figure"><img src="${src}" alt="${alt}" loading="lazy" /></figure>`;
  });

  // Inline formatting
  html = html
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`\n]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

  // Every heading gets an id; H2s also go into the table of contents, in document order.
  html = html.replace(/^(#{2,3}) (.+)$/gm, (_m, hashes: string, inner: string) => {
    const text = headingText(inner);
    const id = uniqueId(text);
    const tag = hashes.length === 2 ? "h2" : "h3";
    if (tag === "h2") toc.push({ id, text });
    return `<${tag} id="${id}">${inner}</${tag}>`;
  });

  // Ordered lists — capture consecutive numbered lines as one block
  html = html.replace(/(?:^\d+\. .+$\n?)+/gm, (block) => {
    const items = block.trim().split('\n')
      .map(line => `<li>${line.replace(/^\d+\.\s*/, '')}</li>`)
      .join('');
    return `<ol>${items}</ol>\n`;
  });

  // Unordered lists — capture consecutive bullet lines as one block
  html = html.replace(/(?:^- .+$\n?)+/gm, (block) => {
    const items = block.trim().split('\n')
      .map(line => `<li>${line.replace(/^-\s*/, '')}</li>`)
      .join('');
    return `<ul>${items}</ul>\n`;
  });

  // Tables — capture header + separator + rows
  html = html.replace(/(?:^\|.+\|\n?)+/gm, (block) => {
    const lines = block.trim().split('\n').filter(l => l.trim());
    const isSeparator = (l: string) => /^\|[\s|:-]+\|$/.test(l.trim());
    const parseRow = (l: string) =>
      l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());

    const headerLine = lines[0];
    const bodyLines = lines.filter((_, i) => i > 0 && !isSeparator(lines[i]));

    const headerCells = parseRow(headerLine).map(c => `<th>${c}</th>`).join('');
    const bodyRows = bodyLines
      .map(l => `<tr>${parseRow(l).map(c => `<td>${c}</td>`).join('')}</tr>`)
      .join('');

    return `<div class="blog-table-scroll"><table><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table></div>\n`;
  });

  // Wrap bare text lines in <p> (skip lines that are already HTML tags or placeholders)
  html = html.replace(/^(?!<|__CB_|$)(.+)$/gm, '<p>$1</p>');

  // Restore code blocks
  codeBlocks.forEach((block, i) => {
    html = html.replace(`__CB_${i}__`, block);
  });

  // Collapse extra blank lines
  html = html.replace(/\n{2,}/g, '\n');

  return { html, toc };
}
