export const requestWords = ["Hiring", "Looking for", "Seeking", "Recommend", "Freelance", "Contract"];
export const workplaces = ["Remote", "Hybrid", "On-site"];
export const jobTypes = ["Contract", "Freelance", "Full-time", "Part-time", "Project-based"];
export const services = [
  {label:"Web development", words:["web developer","web development","website developer","WordPress","Shopify"]},
  {label:"Mobile apps", words:["mobile app","app developer","React Native","Flutter","app development"]},
  {label:"GoHighLevel", words:["GoHighLevel","Go High Level","GHL"]},
  {label:"AI & automation", words:["automation","AI agent","chatbot","Zapier","n8n"]},
  {label:"UI/UX", words:["UI/UX","UX designer","UI designer","product designer"]},
  {label:"Graphic design", words:["graphic designer","graphic design","branding"]},
  {label:"Developers", words:["developer","software engineer","Java developer","Microsoft 365"]},
  {label:"Agencies & freelancers", words:["development agency","digital agency","freelancer","independent developer","freelance developer"]},
  {label:"Search marketing", words:["SEO","AEO","GEO specialist"]},
  {label:"Digital marketing", words:["email marketing","Google Ads","Meta Ads","digital marketing"]},
];
export const defaultTerms = { preset:"", skill: "web developer", intent: "", workplace: "", jobType: "", location: "" };

function quoted(text, max) {
  if (typeof text !== "string" || text.length > max) return "";
  const phrase = text.replace(/["\\]/g, "").replace(/\s+/g, " ").trim();
  return /[\p{L}\p{N}]/u.test(phrase) ? '"' + phrase + '"' : "";
}

/** @param {{preset?:string, skill:string, intent:string, workplace?:string, jobType?:string, location?:string}} terms */
export function serviceQuery(terms) {
  return buildQuery(terms);
}

/** @param {Parameters<typeof serviceQuery>[0]} terms @param {string[] | undefined} [group] */
function buildQuery(terms, group) {
  if (!terms) return "";
  const {skill, intent, workplace = "", jobType = "", location = ""} = terms;
  const preset = terms.preset ?? "";
  const selected = preset === "all" ? services : services.filter(item => item.label === preset);
  const phrase = preset === "" ? quoted(skill, 90) : selected.length
    ? "(" + (group ?? selected.flatMap(item => item.words)).map(word => quoted(word,90)).join(" OR ") + ")" : "";
  if (!phrase || typeof location !== "string" || location.length > 60 ||
      (intent !== "" && !requestWords.includes(intent)) ||
      (workplace !== "" && !workplaces.includes(workplace)) ||
      (jobType !== "" && !jobTypes.includes(jobType))) return "";
  const place = quoted(location, 60);
  if (location.trim() && !place) return "";
  const match = intent ? '"' + intent + '"' : '("looking for" OR hiring OR seeking OR recommend)';
  const words = [match, phrase];
  if (workplace) words.push(workplace === "On-site" ? '("on-site" OR onsite OR "on site")' : quoted(workplace, 30));
  if (jobType && jobType !== intent) words.push(quoted(jobType, 30));
  if (place) words.push(place);
  return words.join(" AND ");
}

// The provider's post limit applies to EACH query. Divide the overall budget
// between groups, including when the owner has set a smaller maximum.
 /** @param {Parameters<typeof serviceQuery>[0]} terms @param {number} limit */
export function serviceSearch(terms, limit) {
  const query = serviceQuery(terms);
  if (!query || !Number.isInteger(limit) || limit < 1) throw Error("Invalid LinkedIn service search");
  const cap = Math.min(limit, 10);
  if (terms.preset !== "all") return {searchQueries:[query],maxPosts:cap};
  const count = Math.min(cap, 5);
  const searchQueries = Array.from({length:count}, (_,i) => {
    const first = Math.floor(i * services.length / count);
    const end = Math.floor((i+1) * services.length / count);
    const words = services.slice(first,end).flatMap(item => item.words);
    return buildQuery(terms, words);
  });
  return {searchQueries, maxPosts:Math.floor(cap/count)};
}
