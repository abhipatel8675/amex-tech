export const audiences = ["Individual", "Agency", "Both", "Check post"] as const;
export type Audience = typeof audiences[number];
export function audienceFor(text:string): Audience {
  const agency = /\bagenc(?:y|ies)\b/i.test(text) && !/\b(no agencies|individuals? only)\b/i.test(text);
  const person = /\b(freelanc(?:e|er|ers)|individuals?|contractor|contract role)\b/i.test(text) && !/\b(no freelancers|agencies only)\b/i.test(text);
  return agency && person ? "Both" : agency ? "Agency" : person ? "Individual" : "Check post";
}
export function parseShortlist(raw:string) {
  const lines=raw.trim().split(/\r?\n/);
  if (!raw.trim() || raw.length>40000 || lines.length>25) throw new Error("Add 1 to 25 requests.");
  return lines.map((line,i)=>{
    const [link,who,title,body,draft,...rest]=line.split("|").map(s=>s.trim());
    const url=link.split(/[?#]/)[0].replace(/\/$/,"");
    if(!/^https:\/\/www\.linkedin\.com\/posts\/[\w-]*\d{15,20}-[\w-]+$/.test(url) || !audiences.some(a=>a===who) || !title || !body || !draft || rest.length || title.length>200 || body.length>1000 || draft.length>1000)
      throw new Error("Check the public LinkedIn post link and five fields on line "+(i+1)+".");
    return {url,who:who as Audience,title,body,draft};
  });
}
