export const LINKEDIN_CONTRACTS = "LinkedIn remote contracts";
export const LINKEDIN_CONTRACT_HOURS = 7 * 24;

export const LINKEDIN_CONTRACT_QUERY =
  '(hiring OR seeking OR "looking for" OR "contract opportunity") AND ' +
  '(remote OR "work from anywhere") AND (contract OR freelance OR contractor OR "ad hoc") AND ' +
  '("frontend engineer" OR "frontend developer" OR "front end engineer" OR React OR TypeScript OR "full stack developer")';

/** @param {string} text */
export function isLinkedInContract(text) {
  if (/\b(?:hire me|open to work|seeking work|looking for (?:a |my next )?(?:job|clients)|unpaid|volunteer|equity[- ]only|position filled|role filled|no longer hiring|not hiring)\b/i.test(text)) return false;
  if (/\b(?:permanent|full[- ]time) (?:employee|employment|only|salaried)\b/i.test(text)) return false;
  return /\b(?:hiring|seeking|looking for|we need|apply|opportunity|wanted)\b/i.test(text) &&
    /\b(?:remote|work from (?:home|anywhere))\b/i.test(text) &&
    /\b(?:contract(?:or|ing)?|freelanc(?:e|er|ing)|ad hoc|project[- ]based)\b/i.test(text) &&
    /\b(?:front[- ]?end|full[- ]?stack|react|javascript|typescript|software (?:engineer|developer)|web developer)\b/i.test(text);
}
