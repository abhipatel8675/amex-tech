// Private team bookmarks only. No crawling, relay address extraction or posting.
export function bookmarks(raw:string){
  const lines=raw.trim().split(/\r?\n/);
  if(!raw.trim()||raw.length>25000||lines.length>25)throw Error("Use 1–25 bookmarks.");
  return lines.map((line,i)=>{
    const [link,city,title,body,posted,...extra]=line.split("|").map(s=>s.trim());
    const url=link?.split(/[?#]/)[0];
    if(!/^https:\/\/(?:[a-z0-9-]+\.)?craigslist\.org\/(?:view\/d\/[\w-]+\/[\w-]+|(?:[\w-]+\/){1,5}\d+\.html)$/i.test(url)||!city||city.length>80||!title||title.length>160||!body||body.length>600||extra.length||
      (posted&&(!/^\d{4}-\d\d-\d\dT\d\d:\d\d(?:Z|[+-]\d\d:\d\d)$/.test(posted)||!Number.isFinite(Date.parse(posted))||Date.parse(posted)>Date.now())))
      throw Error("Check Craigslist URL, city, title, notes and optional timestamp on line "+(i+1));
    return {platform:"craigslist",origin:"manual",status:"new",url,community:city,title,body,posted_at:posted?new Date(posted).toISOString():null};
  });
}
export function inArea(where:string,area:string){
  if(area==="la")return /\b(Los Angeles|Westwood|Hollywood|Santa Monica|Long Beach|Pasadena|Burbank|Glendale|Culver City)\b/i.test(where)&&/\b(CA|California)\b/i.test(where);
  if(area==="ca")return /\b(CA|California)\b/i.test(where);
  return true;
}
