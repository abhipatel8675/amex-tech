"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { isDeviceMockup } from "@/lib/portfolioImages";
import {
  categoryGroups,
  categoryLabel,
  projectsForCategoryGroup,
  projectsForStack,
  stackGroups,
  type Project,
} from "@/data/projects";


import theme from "@/components/agency/launch-preview.module.css";
import s from "./portfolio-grid.module.css";

function ProjectCard({ project }: { project: Project }) {
  const containsDevice = project.category === "Mobile App";
  const fit = containsDevice
    ? "object-contain p-4"
    : `object-cover ${project.imagePosition ?? (isDeviceMockup(project.image) ? "object-center" : "object-top")}`;

  return (
    <li className={`${theme.reveal} ${s.card}`}>
      <Link href={`/portfolio/${project.slug}`} className={s.cardLink}>
        <div
          className={s.image}
          style={{ background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})` }}
        >
          {project.image && (
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className={fit}
              unoptimized={project.image.startsWith("http")}
            />
          )}
        </div>
        <div className={s.copy}>
          <p className={s.category}>{categoryLabel(project.category)}</p>
          <h2>{project.title}</h2>
          <p>{project.shortDesc}</p>
          {project.technologies.length > 0 && (
            <ul className={s.tags} aria-label="Technologies used">
              {project.technologies.slice(0, 3).map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          )}
          <span className={theme.caseLink}>View case study <ArrowUpRight size={16} aria-hidden="true" /></span>
        </div>
      </Link>
      {project.liveUrl?.startsWith("https://") && (
        <a className={s.projectLiveLink} href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit live site for ${project.title}`}>
          Visit live site <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
    </li>
  );
}

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeStack, setActiveStack] = useState<string>("All");

  // Homepage links arrive as /portfolio?category=Websites (and ?stack=Node.js & APIs)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");
    const stack = params.get("stack");
    /* eslint-disable react-hooks/set-state-in-effect -- sync filters from the URL after hydration */
    if (category && categoryGroups.some((g) => g.name === category)) {
      setActiveCategory(category);
    }
    if (stack && stackGroups.some((g) => g.name === stack)) {
      setActiveStack(stack);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  function updateUrl(key: "category" | "stack", value: string) {
    const url = new URL(window.location.href);
    if (value === "All") url.searchParams.delete(key);
    else url.searchParams.set(key, value);
    window.history.replaceState(null, "", url);
  }
  function chooseCategory(category: string) {
    setActiveCategory(category);
    updateUrl("category", category);
  }
  function chooseStack(stack: string) {
    setActiveStack(stack);
    updateUrl("stack", stack);
  }
  function clearAll() {
    chooseCategory("All");
    chooseStack("All");
  }

  const categoryOptions = [
    { name: "All", count: projects.length },
    ...categoryGroups
      .map((g) => ({ name: g.name as string, count: projectsForCategoryGroup(projects, g.name).length }))
      .filter((g) => g.count > 0),
  ];
  const stacks = stackGroups
    .map((g) => ({ name: g.name as string, count: projectsForStack(projects, g.name).length }))
    .filter((g) => g.count > 0);
  const stackOptions = [{ name: "All", count: projects.length }, ...stacks];

  const byCategory = activeCategory === "All" ? projects : projectsForCategoryGroup(projects, activeCategory);
  const filtered = activeStack === "All" ? byCategory : projectsForStack(byCategory, activeStack);
  const isFiltered = activeCategory !== "All" || activeStack !== "All";

  return (
    <>
      {/* Filters */}
      <div className="mb-12 space-y-6">
        {/* Service filter: scrolls sideways on small screens */}
        <div className="-mx-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
          <div
            role="group"
            aria-label="Filter by service"
            className="inline-flex gap-1 rounded-full bg-[#efeee6] p-1 ring-1 ring-[#dadcd1]/70"
          >
            {categoryOptions.map(({ name, count }) => {
              const active = activeCategory === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => chooseCategory(name)}
                  aria-pressed={active}
                  className={`relative min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a722a] ${
                    active ? "bg-white text-[#111111] shadow-sm" : "text-[#111111] hover:bg-white/50"
                  }`}
                >
                  <span className="relative">
                    {name}
                    <span className={`ml-1.5 text-xs ${active ? "text-[#7a5807]" : "text-[#111111]"}`}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Technology filter */}
        <div>
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]">Filter by technology</p>
            <p className="text-sm text-[#111111]" aria-live="polite">
              {filtered.length} project{filtered.length !== 1 ? "s" : ""}
              {isFiltered && (
                <>
                  {" · "}
                  <button type="button" onClick={clearAll} className="font-medium text-[#7a5807] underline underline-offset-2">
                    Clear
                  </button>
                </>
              )}
            </p>
          </div>

          {/* Mobile: native dropdown */}
          <div className="relative sm:hidden">
            <select
              aria-label="Filter by technology"
              value={activeStack}
              onChange={(e) => chooseStack(e.target.value)}
              className="h-12 w-full appearance-none rounded-lg border border-[#dadcd1] bg-white pl-4 pr-11 text-[15px] font-medium text-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a722a]"
            >
              {stackOptions.map(({ name, count }) => (
                <option key={name} value={name}>
                  {name === "All" ? "All technologies" : name} ({count})
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#111111]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m5 8 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Desktop: pills */}
          <div role="group" aria-label="Filter by technology" className="hidden flex-wrap gap-2 sm:flex">
            {stackOptions.map(({ name, count }) => {
              const active = activeStack === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => chooseStack(name)}
                  aria-pressed={active}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a722a] ${
                    active
                      ? "border-[#1a1a1a] bg-[#1a1a1a] text-white"
                      : "border-[#dadcd1] bg-white text-[#111111] hover:border-[#9a722a] hover:text-[#111111]"
                  }`}
                >
                  {name === "All" ? "All technologies" : name}
                  <span className={`text-xs ${active ? "text-[#e7c98a]" : "text-[#111111]"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {filtered.length === 0 && (
        <p className="mb-12 text-[#111111]">
          No projects match these filters yet.{" "}
          <button type="button" className="font-medium text-[#7a5807] underline" onClick={clearAll}>
            Clear filters
          </button>
        </p>
      )}

      <ul className={s.grid}>
        {filtered.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </ul>
    </>
  );
}
