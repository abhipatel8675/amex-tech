export const requestWords = ["Hiring", "Looking for", "Seeking", "Recommend", "Freelance", "Contract"];
export const workplaces = ["Remote", "Hybrid", "On-site"];
export const jobTypes = ["Contract", "Freelance", "Full-time", "Part-time", "Project-based"];
export const defaultTerms = { skill: "web developer", intent: "", workplace: "", jobType: "", location: "" };

function quoted(text, max) {
  if (typeof text !== "string" || text.length > max) return "";
  const phrase = text.replace(/["\\]/g, "").replace(/\s+/g, " ").trim();
  return /[\p{L}\p{N}]/u.test(phrase) ? '"' + phrase + '"' : "";
}

/** @param {{skill:string, intent:string, workplace?:string, jobType?:string, location?:string}} terms */
export function serviceQuery(terms) {
  if (!terms) return "";
  const {skill, intent, workplace = "", jobType = "", location = ""} = terms;
  const phrase = quoted(skill, 90);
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
