import { buyerReply, type PortfolioEntry } from "@/lib/prospects/proposal";
type Sample = PortfolioEntry & { technologies: string[] };
const platforms = [
  /\b(?:wordpress|woocommerce|elementor|wp)\b/i,
  /\bshopify\b/i,
  /\bwebflow\b/i,
  /\bwix\b/i,
  /\b(?:gohighlevel|ghl)\b/i,
  /\b(?:ios|android|react native|flutter|mobile app)\b/i,
  /\bsupabase\b/i,
];
const skip = new Set(
  "the for and with looking your our this website project developer development design need using help build from that work have into about application".split(
    " "
  )
);
const words = (s: string) =>
  new Set(
    (s.toLowerCase().match(/[a-z0-9+#]{3,}/g) || []).filter((w) => !skip.has(w))
  );
export function shortlist(brief: string, projects: Sample[]) {
  const requested = platforms.filter((re) => re.test(brief));
  const terms = words(brief);
  return projects
    .flatMap((p) => {
      if (
        !/^[a-z0-9-]+$/i.test(p.slug) ||
        /full.?time.?win|hype.?live|coming soon|unfinished/i.test(
          p.title + " " + p.slug + " " + p.shortDesc
        )
      )
        return [];
      const stack = [p.category, ...p.technologies, ...p.tags].join(" ");
      const hits = requested.filter((re) => re.test(stack)).length;
      if (requested.length && !hits) return [];
      const shared = [...words(stack)].filter((w) => terms.has(w)).length;
      if (!hits && !shared) return [];
      const extra = [...words(p.title + " " + p.shortDesc)].filter((w) =>
        terms.has(w)
      ).length;
      const score =
        7 * hits +
        3 * shared +
        Math.min(3, extra) +
        3 * Math.max(0, shared - 1);
      return score >= 5
        ? [
            {
              score,
              name: p.title,
              stack: p.technologies.join(" · "),
              url: "https://amextechnology.com/portfolio/" + p.slug,
            },
          ]
        : [];
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}
export function draftProposal(
  brief: string,
  projects: Sample[],
  individual: boolean
) {
  const plan = buyerReply(brief, [], individual);
  if (!plan) return "";
  const body = plan.body.replace(
    /^Hi, I’m Abhi Patel(?: from Amex Technology)?\.\s*/,
    ""
  );
  const sample =
    plan.links &&
    !individual &&
    !/without (?:examples|portfolio)|no samples/i.test(brief)
      ? shortlist(brief, projects)[0]
      : null;
  const signature = individual ? "Abhi Patel" : "Abhi Patel · Amex Technology";
  return [body, sample?.url, signature].filter(Boolean).join("\n\n");
}
