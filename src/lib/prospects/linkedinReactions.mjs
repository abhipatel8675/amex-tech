export const LINKEDIN_REACTIONS = "LinkedIn profile reactions";
export const LINKEDIN_REACTIONS_ACTOR = "harvestapi~linkedin-profile-reactions";

/** @param {unknown} value */
export function linkedInProfile(value) {
  if (typeof value !== "string" || value.length > 500) return null;
  try {
    const url = new URL(value.trim());
    const path = url.pathname.match(/^\/in\/([a-z0-9_-]{2,150})(?:\/recent-activity\/reactions)?\/?$/i);
    if (url.protocol !== "https:" || !/^(?:[a-z]{2,3}\.)?linkedin\.com$/i.test(url.hostname) ||
        url.username || url.password || url.port || !path) return null;
    return "https://www.linkedin.com/in/" + path[1];
  } catch {
    return null;
  }
}

/** @param {string} text */
export function isRemoteHiring(text) {
  if (/\b(?:hire me|open to work|seeking work|unpaid|volunteer|position filled|role filled|no longer hiring|not hiring|onsite only|on-site only|hybrid only)\b/i.test(text)) return false;
  return /\b(?:hiring|recruiting|apply|job opening|we need|looking for|vacancy)\b/i.test(text) &&
    /\b(?:remote|work from (?:home|anywhere))\b/i.test(text) &&
    /\b(?:front[- ]?end|back[- ]?end|full[- ]?stack|react|javascript|typescript|software (?:engineer|developer)|web developer|mobile developer)\b/i.test(text);
}
