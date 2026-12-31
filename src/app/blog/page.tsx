import agencyStyles from "@/components/agency/agency.module.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/home/CTASection";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { blogPosts } from "@/data/blog";
import { sortBlogPosts } from "@/lib/blogOrder";
import FixItCTA from "@/components/blog/FixItCTA";
import { ArrowRight, ArrowLeft, Clock } from "lucide-react";

const POSTS_PER_PAGE = 9;

type Props = { searchParams: Promise<{ [key: string]: string | string[] | undefined }> };

function parsePage(raw: string | string[] | undefined, totalPages: number) {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const parsed = value ? parseInt(value, 10) : 1;
  if (!Number.isFinite(parsed) || parsed < 1) return 1;
  return Math.min(parsed, Math.max(totalPages, 1));
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const totalPages = Math.max(1, Math.ceil((blogPosts.length - 1) / POSTS_PER_PAGE));
  const page = parsePage((await searchParams).page, totalPages);
  const baseTitle = "Guides for Business Owners & App Builders";
  const baseDescription =
    "Practical guides on website and app costs, hiring developers and fixing common app problems, written by the Amex Technology team from real client projects.";
  const title = page > 1 ? `${baseTitle} – Page ${page}` : baseTitle;
  const canonical = page > 1 ? `https://amextechnology.com/blog?page=${page}` : "https://amextechnology.com/blog";

  return {
    title,
    description: baseDescription,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${title} | Amex Technology`,
      description: baseDescription,
      url: canonical,
    },
    twitter: {
      title: `${title} | Amex Technology`,
      description: baseDescription,
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://amextechnology.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://amextechnology.com/blog" },
  ],
};

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Guides for Business Owners & App Builders",
  description:
    "Practical guides on website and app costs, hiring developers and fixing common problems from the Amex Technology team.",
  url: "https://amextechnology.com/blog",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: blogPosts.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `https://amextechnology.com/blog/${post.slug}`,
      name: post.title,
    })),
  },
};

export default async function BlogPage({ searchParams }: Props) {
  // Newest first: the most recently published post is the featured one, the rest follow by date.
  const sorted = sortBlogPosts(blogPosts);
  const featured = sorted[0];
  const allRest = sorted.slice(1);

  const totalPages = Math.max(1, Math.ceil(allRest.length / POSTS_PER_PAGE));
  const page = parsePage((await searchParams).page, totalPages);
  const start = (page - 1) * POSTS_PER_PAGE;
  const rest = allRest.slice(start, start + POSTS_PER_PAGE);
  const showFeatured = page === 1;

  return (
    <div className="bg-[#f7f6f2] text-[#111111] min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
      <Navbar />
      <main id="main-content">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />

        {/* Hero */}
        <section className={`${agencyStyles.editorialHeader} max-w-[92rem] mx-auto px-6`}>
          <p className="text-sm font-semibold text-[#7A5807] uppercase tracking-widest mb-5">
            From the Team
          </p>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight max-w-3xl mb-6 leading-tight">
            Fix Guides for Supabase, Firebase, Lovable & Next.js
          </h1>
          <p className="text-[#111111] text-xl max-w-xl leading-8">
            Step-by-step fixes for the errors we solve every week on client projects, plus setup guides for the tools
            around them.
          </p>
          <div className="mt-10">
            <FixItCTA topic="app" source="blog-index" variant="inline" />
          </div>
        </section>

        {/* Featured post */}
        {showFeatured && featured && (
          <section className="pb-12 max-w-[92rem] mx-auto px-6">
            <Link
              href={`/blog/${featured.slug}`}
              className="group block rounded-2xl border border-[#dadcd1] bg-[#f7f6f2] overflow-hidden hover:border-[#c9cbbf] hover:bg-[#efeee6] transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row">
                {/* Visual */}
                <div className="w-full md:w-2/5 aspect-video relative overflow-hidden flex-shrink-0">
                  {featured.image ? (
                    <Image
                      src={featured.image}
                      alt={featured.title}
                      fill
                      quality={90}
                      className={`object-cover ${featured.imagePosition ?? "object-center"}`}
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                  ) : (
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(135deg, ${featured.gradientFrom}20, ${featured.gradientTo}20)`,
                      }}
                    >
                      <div
                        className="absolute inset-0 opacity-40"
                        style={{
                          background: `radial-gradient(ellipse at 30% 50%, ${featured.gradientFrom}80, transparent 70%)`,
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <span className="text-sm text-[#111111] bg-[#efeee6] border border-[#dadcd1] px-3 py-1 rounded-lg">
                        {featured.category}
                      </span>
                      <span className="text-sm text-[#111111] flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> {featured.readTime}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-[#111111] mb-4 group-hover:text-[#7A5807] transition-colors leading-snug">
                      {featured.title}
                    </h2>
                    <p className="text-base text-[#111111] leading-7">{featured.excerpt}</p>
                  </div>
                  <div className="flex items-center gap-2 text-base font-semibold text-[#7A5807] mt-7 group-hover:text-[#7A5807] transition-colors">
                    Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* Post grid */}
        <section className="pb-28 max-w-[92rem] mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" aria-label={`Blog posts, page ${page} of ${totalPages}`}>
            {rest.map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-[#dadcd1] bg-[#f7f6f2] overflow-hidden hover:border-[#c9cbbf] hover:bg-[#efeee6] transition-all duration-300 flex flex-col"
              >
                {/* Visual */}
                <div className="aspect-video relative overflow-hidden">
                  {post.image ? (
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      quality={80}
                      priority={i < 3}
                      className={`object-cover ${post.imagePosition ?? "object-center"} transition-transform duration-500 group-hover:scale-105`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(135deg, ${post.gradientFrom}18, ${post.gradientTo}18)`,
                      }}
                    >
                      <div
                        className="absolute inset-0 opacity-30"
                        style={{
                          background: `radial-gradient(ellipse at 30% 60%, ${post.gradientFrom}70, transparent 70%)`,
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-3.5 flex-1">
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm text-[#111111] bg-[#efeee6] border border-[#dadcd1] px-2.5 py-1 rounded-lg">
                      {post.category}
                    </span>
                    <span className="text-sm text-[#111111] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#111111] group-hover:text-[#7A5807] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[#111111] leading-relaxed flex-1">{post.excerpt}</p>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-[#7A5807] group-hover:text-[#7A5807] transition-colors mt-1">
                    Read <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <nav aria-label="Blog pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2">
              {page > 1 ? (
                <Link
                  href={page - 1 === 1 ? "/blog" : `/blog?page=${page - 1}`}
                  className="flex items-center gap-1.5 text-sm font-medium text-[#111111] border border-[#dadcd1] rounded-lg px-4 min-h-11 hover:border-[#c9cbbf] hover:bg-[#efeee6] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Previous
                </Link>
              ) : (
                <span className="flex items-center gap-1.5 text-sm font-medium text-[#111111]/40 border border-[#dadcd1]/50 rounded-lg px-4 min-h-11 cursor-not-allowed">
                  <ArrowLeft className="w-3.5 h-3.5" /> Previous
                </span>
              )}

              <div className="order-first flex w-full flex-wrap items-center justify-center gap-1.5 sm:order-none sm:w-auto">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <Link
                    key={p}
                    href={p === 1 ? "/blog" : `/blog?page=${p}`}
                    aria-current={p === page ? "page" : undefined}
                    className={`min-w-11 h-11 flex items-center justify-center rounded-lg text-sm font-medium border transition-colors ${
                      p === page
                        ? "bg-[#111111] text-white border-[#111111]"
                        : "text-[#111111] border-[#dadcd1] hover:border-[#c9cbbf] hover:bg-[#efeee6]"
                    }`}
                  >
                    {p}
                  </Link>
                ))}
              </div>

              {page < totalPages ? (
                <Link
                  href={`/blog?page=${page + 1}`}
                  className="flex items-center gap-1.5 text-sm font-medium text-[#111111] border border-[#dadcd1] rounded-lg px-4 min-h-11 hover:border-[#c9cbbf] hover:bg-[#efeee6] transition-colors"
                >
                  Next <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <span className="flex items-center gap-1.5 text-sm font-medium text-[#111111]/40 border border-[#dadcd1]/50 rounded-lg px-4 min-h-11 cursor-not-allowed">
                  Next <ArrowRight className="w-3.5 h-3.5" />
                </span>
              )}
            </nav>
          )}
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
