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
const projectPhrases = {
  "Web development": ["looking for a web developer","need a website","looking for a Shopify developer","need a WordPress developer","redesign our website","looking for a web development agency","website developer needed"],
  "Mobile apps": ["looking for an app developer","need a mobile app","looking for a Flutter developer","build an MVP","looking for a React Native developer","mobile app developer needed"],
  "GoHighLevel": ["looking for a GoHighLevel","need a GHL","looking for a GHL","GoHighLevel expert needed","help with Go High Level","help with GoHighLevel"],
  "AI & automation": ["looking for an automation expert","need help automating","looking for an n8n","need a chatbot","build an AI agent","help with Zapier"],
  "UI/UX": ["looking for a UI/UX designer","need a UX designer","looking for a freelance product designer","UI designer needed","looking for a UI designer","looking for a UX designer"],
  "Graphic design": ["looking for a graphic designer","need a logo","graphic designer needed","looking for a brand designer","need a graphic designer","looking for a freelance graphic designer"],
  "Developers": ["looking for a freelance developer","need a software developer","looking for a full stack developer","looking for a Java developer","looking for a development partner","need help with Microsoft 365"],
  "Agencies & freelancers": ["looking for a development agency","recommend a digital agency","looking for a web agency","need a development partner","looking for a software agency","looking for a freelance web developer"],
  "Search marketing": ["looking for an SEO","need an SEO","SEO expert needed","recommend an SEO","looking for an AEO","looking for a GEO specialist"],
  "Digital marketing": ["looking for a digital marketing agency","need help with Google Ads","looking for a Meta Ads","looking for an email marketing","looking for a digital marketer","looking for a Google Ads"],
};
export const defaultTerms = { extended:false, preset:"", skill: "web developer", intent: "", workplace: "", jobType: "", location: "" };

function quoted(text, max) {
  if (typeof text !== "string" || text.length > max) return "";
  const phrase = text.replace(/["\\]/g, "").replace(/\s+/g, " ").trim();
  return /[\p{L}\p{N}]/u.test(phrase) ? '"' + phrase + '"' : "";
}

// LinkedIn permits five Boolean operators per search. Each additional
// quoted phrase consumes one operator, including optional filters.
function anyOf(words) {
  return words.length === 1 ? words[0] : "(" + words.join(" OR ") + ")";
}

export function validQuery(query) {
  return !!query.trim() && query.length <= 500 &&
    (query.replace(/"[^"]*"/g, "").match(/\b(?:AND|OR|NOT)\b/g) ?? []).length <= 5;
}

/** @param {{extended?:boolean, preset?:string, skill:string, intent:string, workplace?:string, jobType?:string, location?:string}} terms */
export function serviceQuery(terms, offset = 0) {
  if (!terms) return "";
  const {skill, intent, workplace = "", jobType = "", location = "", preset = ""} = terms;
  if (typeof location !== "string" || location.length > 60 ||
      (intent !== "" && !requestWords.includes(intent)) ||
      (workplace !== "" && !workplaces.includes(workplace)) ||
      (jobType !== "" && !jobTypes.includes(jobType))) return "";
  const place = quoted(location, 60);
  if (location.trim() && !place) return "";
  const filters = [];
  if (workplace) filters.push(quoted(workplace, 30));
  if (jobType && jobType !== intent) filters.push(quoted(jobType, 30));
  if (place) filters.push(place);
  const service = services.find(s => s.label === preset);
  const words = preset === "" ? [quoted(skill,90)] : service?.words;
  if (!words?.[0]) return "";
  // Tie the ask to the actual service. Standalone "need" or "looking for"
  // also occurs in unrelated job descriptions and tool requirements.
  if (service && !intent && !jobType && !workplace && !place) {
    const phrases = projectPhrases[service.label];
    const selected = Array.from({length: Math.min(6, phrases.length)}, (_, i) =>
      quoted(phrases[(i+offset)%phrases.length], 90));
    const query = anyOf(selected);
    return validQuery(query) ? query : "";
  }
  const cues = intent ? [quoted(intent,30)] : ['"looking for"', 'need', 'seeking', 'recommend'];
  const remaining = 6 - filters.length;
  const cueCount = Math.min(cues.length, Math.max(2, remaining - words.length));
  const capacity = remaining - cueCount;
  const start = words.length > capacity ? offset % words.length : 0;
  const group = service ? [...words.slice(start), ...words.slice(0,start)]
    .slice(0,capacity).map(w => quoted(w,90)) : words;
  const query = [anyOf(cues.slice(0,cueCount)), anyOf(group), ...filters].join(" AND ");
  return validQuery(query) ? query : "";
}

// One query per category. Rotate synonyms and, for smaller account limits,
// categories hourly without dropping explicit filters or adding paid runs.
/** @param {Parameters<typeof serviceQuery>[0]} terms @param {number} limit */
export function serviceSearch(terms, limit, now = Date.now()) {
  if (!Number.isInteger(limit) || limit < 1) throw Error("Invalid LinkedIn service search");
  const cap = terms?.extended === true && limit >= 10 ? 20 : Math.min(limit, 10);
  const hour = Math.floor(now / 3600000);
  const all = terms?.preset === "all";
  const count = all ? Math.min(cap,services.length) : 1;
  const searchQueries = Array.from({length:count}, (_,i) => {
    const service = services[(hour*count+i)%services.length];
    const query = serviceQuery(all ? {...terms,preset:service.label} : terms, hour);
    if (!query) throw Error("Invalid LinkedIn service search");
    return query;
  });
  return {searchQueries, maxPosts:Math.floor(cap/count)};
}

export function projectPriority(text) {
  if (/\b(?:open to work|hire me|seeking work|looking for (?:a )?job|available for hire)\b/i.test(text)) return -2;
  const project = /\b(?:contracts?|contractors?|freelanc(?:e|er)|agenc(?:y|ies)|fixed[- ]price|project[- ]based|proposal|quote|redesign|rebuild|to (?:build|fix|develop|design|automate))\b/i.test(text);
  if (/\b(?:full[- ]time|permanent|salaried)\b/i.test(text) && !/\b(?:or contract|or freelance)\b/i.test(text)) return -1;
  return project && /\b(?:need|looking for|seeking|recommend|hiring|hire|request|wanted)\b/i.test(text) ? 1 : 0;
}

// Evaluate the original request, never an AI summary or the author's tags.
const domain = /\b(?:web ?sites?|web dev\w*|web design\w*|web agency|wordpress|shopify|woocommerce|mobile apps?|app develop\w*|flutter|react native|mvp|go\s*high\s*level|ghl|automation|automat(?:e|ing)|n8n|zapier|chatbots?|ai agents?|ui|ux|product design\w*|graphic design\w*|brand design\w*|logo|developers?|development (?:partner|agency)|software (?:agency|engineer)|microsoft 365|seo|aeo|geo specialist|digital (?:agency|market\w*)|email marketing|(?:google|meta) ads|crm|saas|landing page)\b/i;
export function isClientRequest(text) {
  const body = text.replace(/https?:\/\/\S+/gi," ").replace(/#[\w-]+/g," ");
  if (projectPriority(body)<0 || /\b(?:internship|are you looking for|do you need|we offer|my portfolio|looking for clients|position filled)\b/i.test(body)) return false;
  return body.split(/[.!?\n]/).some(line=>{
    const ask = /\b(?:looking for|looking to hire|need(?:s)?|seeking|recommend(?:ations)?|anyone know|can someone|request for proposals|hiring (?:a |an )?(?:freelance|contract))\b/i.exec(line);
    if (ask && domain.test(line.slice(ask.index,ask.index+100))) return true;
    return domain.test(line) && /\b(?:needed|wanted|help with|redesign our|build an? |quote for)\b/i.test(line);
  });
}
