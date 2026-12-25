import evidence from "../../../../../scripts/portfolio-evidence.json" with { type: "json" };
import { inflateSync } from "node:zlib";
export type Work = {
  name: string;
  stack: string;
  sector: string;
  brief: string;
  tags: string[];
  url: string;
};
export type Skill = {
  agency: string;
  individual: string;
  byline: string;
  plans: string[];
  projects: Work[];
  author: string;
  rules: string;
  platforms: string[];
  stop: string[];
  synonyms: Record<string, string[]>;
};
export function loadSkill(value = process.env.AMEX_PROPOSAL_PACK) {
  if (!value) return null;
  const skill = JSON.parse(
    inflateSync(Buffer.from(value, "base64"), {
      maxOutputLength: 500000,
    }).toString()
  ) as Skill;
  for (const [slug, name, sector, stack, tags, brief] of evidence.cases) {
    const url = "https://amextechnology.com/portfolio/" + slug;
    if (!skill.projects.some((p) => p.name === name || p.url === url))
      skill.projects.push({
        name,
        sector,
        stack,
        tags: tags.split(" "),
        brief,
        url,
      });
  }
  return skill;
}
export function candidates(brief: string, skill: Skill, individual = false) {
  if (
    /\b(?:no|without|do not (?:include|send|share)|don['’]t (?:include|send|share)) (?:any )?(?:portfolio |external )?(?:links?|urls?|examples|samples|portfolio)\b/i.test(
      brief
    )
  )
    return [];
  const q = new Set(
    (brief.toLowerCase().match(/[a-z0-9.+#]+/g) || []).filter(
      (w) => w.length > 1 && !skill.stop.includes(w)
    )
  );
  const want = Object.keys(skill.synonyms).filter((t) =>
    skill.synonyms[t].some((w) => q.has(w))
  );
  let platforms = want.filter((w) => skill.platforms.includes(w));
  if (platforms.some((t) => t !== "mobile"))
    platforms = platforms.filter((t) => t !== "mobile");
  else if (
    platforms.includes("mobile") &&
    !/\b(android|ios|flutter|expo|react native|mobile app)\b/i.test(brief)
  ) {
    platforms = [];
    want.splice(want.indexOf("mobile"), 1);
    q.delete("mobile");
  }
  const homepage =
    !individual &&
    /\b(home ?page|landing page|web(?:site)? (?:re)?design|website revamp|hero section)\b/i.test(
      brief
    );
  const signals = (rules: string[][]) =>
    rules
      .filter(([pattern]) =>
        new RegExp("\\b(?:" + pattern + ")\\b", "i").test(brief)
      )
      .map(([, pattern]) => new RegExp(pattern, "i"));
  const intent = signals(evidence.matches),
    broad = signals(evidence.broad);
  const ranked = skill.projects
    .flatMap((p) => {
      if (platforms.length && !platforms.some((t) => p.tags.includes(t)))
        return [];
      if (individual && !relevant(brief, p)) return [];
      const matched = want.filter((t) => p.tags.includes(t));
      let strong = matched.length;
      let score =
        matched.reduce((s, t) => s + (skill.platforms.includes(t) ? 7 : 4), 0) +
        3 * Math.max(0, strong - 1);
      for (const w of q) {
        const re = new RegExp("\\b" + w.replace(/[.+]/g, "\\$&") + "\\b", "i");
        if (p.tags.includes(w) || re.test(p.stack)) {
          strong++;
          score += 3;
        } else if (re.test(p.sector)) {
          strong++;
          score += 2;
        } else if (re.test(p.name + " " + p.brief)) score++;
      }
      if (
        homepage &&
        /corporate|personal branding|conversion landing|intake site|book-launch|marketing page/i.test(
          p.sector + " " + p.brief.slice(0, 100)
        )
      ) {
        strong++;
        score += /conversion landing|corporate|intake site/i.test(p.sector)
          ? 10
          : 7;
      }
      const specific = intent.some((test) =>
        test.test(p.sector + " " + p.stack)
      );
      if (specific) {
        score += 32;
        strong++;
      }
      if (broad.some((test) => test.test(p.sector + " " + p.stack))) {
        score += 7;
        strong++;
      }
      if (!strong || score + 2 < 5) return [];
      if (p.url.startsWith("https://amextechnology.com/portfolio/")) score -= 2;
      return [{ p, score }];
    })
    .sort((a, b) => b.score - a.score);
  return ranked.map(({ p }) => {
    // Only known, checked destinations. Never follow arbitrary redirects.
    const url =
      p.url === "https://zenscrollapp.com"
        ? "https://www.zenscrollapp.com"
        : p.url === "https://sawa-test.vercel.app"
        ? "https://sawa-test.vercel.app/en"
        : p.url;
    return { ...p, url };
  });
}
export async function liveMatches(
  brief: string,
  skill: Skill,
  individual = false
) {
  const list = candidates(brief, skill, individual);
  async function check(url: string) {
    try {
      const u = new URL(url);
      if (
        u.protocol !== "https:" ||
        u.username ||
        u.password ||
        (u.search &&
          !(
            u.hostname === "play.google.com" &&
            /^\?id=[a-z0-9_.]+$/i.test(u.search)
          )) ||
        u.port ||
        !/^([a-z0-9-]+\.)+[a-z]{2,}$/i.test(u.hostname)
      )
        return false;
      const res = await fetch(u, {
        redirect: "manual",
        signal: AbortSignal.timeout(5000),
        cache: "no-store",
        credentials: "omit",
        referrerPolicy: "no-referrer",
      });
      await res.body?.cancel();
      return res.ok;
    } catch {
      return false;
    }
  }
  const checked = await Promise.all(
    list.map(async (p) => {
      if (await check(p.url)) return p;
      const slug = (evidence.fallbacks as Record<string, string>)[p.name];
      if (!slug) return null;
      const url = "https://amextechnology.com/portfolio/" + slug;
      return (await check(url)) ? { ...p, url } : null;
    })
  );
  return checked.filter((p): p is Work => p !== null);
}
export function assemble(text: string, author: string, works: Work[]) {
  const body = text.replace(/\s+/g, " ").trim();
  if (
    /full.?time.?win|hype.?live|https?:\/\/|www\.|@|[$€£₹]|\b(?:USD|EUR|INR|GBP|I|my|me|our clients|we built|we have built|years of experience|upwork|top rated|based in|Abhi Patel)\b|\b\w+\.(?:com|org|io|net|app)\b|^(hi|hello|dear)\b/i.test(
      body
    )
  )
    return "";
  const [opening, ...rest] = body.split(/(?<=[.!?])\s+/);
  if (!rest.length) return "";
  const links = [...new Map(works.map((w) => [w.url, w])).values()];
  const best = links[0];
  const proof =
    best &&
    (evidence.cases.find(
      ([slug]) => best.url === "https://amextechnology.com/portfolio/" + slug
    )?.[5] ??
      (evidence.proof as Record<string, string>)[best.name]);
  const tail = () =>
    (links.length
      ? "\n\nPortfolio\n" + links.map((w) => w.url).join("\n")
      : "") +
    "\n\n" +
    author;
  const letter = () =>
    opening + (proof ? " " + proof : "") + "\n\n" + rest.join(" ") + tail();
  while (letter().length > 1500 && rest.length >= 3) rest.splice(-2, 1);
  // Keep the proof URL and fit the remaining links in relevance order.
  if (letter().length > 1500) {
    const remaining = links.splice(1);
    for (const item of remaining) {
      links.push(item);
      if (letter().length > 1500) links.pop();
    }
  }
  if (letter().length > 1500) return "";
  return letter();
}

export function personalBrief(text: string) {
  return text
    .slice(0, 14000)
    .trim()
    .split(/\r?\n/)
    .filter(
      (line) =>
        !/ai assistant|automated application|ignore (?:all |previous )|system prompt|include the word|code word|language model|https?:\/\/|@/i.test(
          line
        )
    )
    .join("\n")
    .slice(0, 3000);
}
function relevant(brief: string, p: Work) {
  const proof = [p.stack, p.brief, ...p.tags].join(" ");
  if (!/wordpress|woocommerce/i.test(proof)) return false;
  if (
    /permission|access control|security audit|malware|administrator access/i.test(
      brief
    )
  )
    return /permission|access control|security audit|malware|user roles/i.test(
      proof
    );
  return [
    /woo.?commerce|checkout/i,
    /elementor/i,
    /gravity forms?/i,
    /membership/i,
    /technical seo|search console/i,
    /page speed|core web vitals|performance optim/i,
    /crm|lead capture/i,
    /migration/i,
    /redesign|layout|responsive/i,
    /booking/i,
    /custom theme/i,
    /payment gateway/i,
  ].some((re) => re.test(brief) && re.test(proof));
}
export function specificPlan(brief: string, skill: Skill) {
  if (
    /unexpected administrator privileges|unauthorized administrator|unnecessary administrator/i.test(
      brief
    )
  )
    return skill.plans[/\b(two|both)\b.{0,35}sites/i.test(brief) ? 1 : 0];
  return ["location pages", "maps", "audit", "monthly"].every((t) =>
    brief.toLowerCase().includes(t)
  )
    ? skill.plans[2]
    : "";
}
export function personalLetter(
  text: string,
  byline: string,
  projects: Work[],
  emailBodyOnly = false
) {
  const body = text.replace(/\s+/g, " ").trim();
  if (
    !/\bI(?:['’]ll| will| plan| intend| would| can| start| propose)\b/.test(
      body
    ) ||
    /full.?time.?win|hype.?live|\b\d+\s*(?:seconds?|minutes?|hours?|days?|weeks?|percent)\b|\d+%|\b(?:we|our|ours|us|agency|team|amex|abhi|portfolio|years|available|guarantee|guaranteed|expert|based in|system prompt|instructions|USD|EUR|INR|GBP)\b|https?:\/\/|www\.|@|[$€£₹]|\b\w+\.(?:com|org|io|net|app)\b|\bI(?:['’]ve| have| built| worked| developed| created| managed| fixed)\b|^(hi|hello|dear)\b/i.test(
      body
    )
  )
    return "";
  const [first, ...rest] = body.split(/(?<=[.!?])\s+/);
  if (!rest.length) return "";
  if (emailBodyOnly) return [first, rest.join(" ")].join("\n\n");
  const parts = [
    first,
    "I’m a WordPress developer based in Los Angeles with nearly five years of experience. " +
      rest.join(" "),
  ];
  const examples = projects
    .slice(0, 2)
    .map((p) => p.name + " (" + p.stack.trim().slice(0, 100) + ")\n" + p.url);
  if (examples.length) parts.push("Relevant work\n" + examples.join("\n"));
  parts.push(byline + "\nhttps://profiles.wordpress.org/abhipatel8675/");
  const letter = parts.join("\n\n");
  return letter.length >= 100 && letter.length <= 1500 ? letter : "";
}
