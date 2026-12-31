// Cross-source comparison uses identity, not a guess about who a buyer is.
// Strip only known tracking keys; never discard job IDs or arbitrary query params.
export function canonicalOpportunity(url:string):string|null{
  try{
    const u=new URL(url);
    if(!["http:","https:"].includes(u.protocol))return null;
    u.hostname=u.hostname.toLowerCase().replace(/^www\./,"");
    u.hash="";
    for(const key of Array.from(u.searchParams.keys()))if(/^utm_/i.test(key)||["fbclid","gclid","igshid","mkt_tok","ref_src"].includes(key.toLowerCase()))u.searchParams.delete(key);
    u.searchParams.sort();
    return u.hostname+u.pathname.replace(/\/$/,"")+u.search;
  }catch{return null;}
}
type IdentityPost={url:string;platform:string;external_id?:string|null;title?:string|null;body?:string|null;author?:string|null;author_url?:string|null};
const normalized=(s:string|null|undefined)=>(s??"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
export function opportunityMatch(a:IdentityPost,b:IdentityPost):"confirmed"|"ambiguous"|null{
  const url=canonicalOpportunity(a.url);
  if(url&&url===canonicalOpportunity(b.url))return "confirmed";
  if(a.platform===b.platform&&a.external_id&&a.external_id===b.external_id)return "confirmed";
  const title=normalized(a.title),body=normalized(a.body),buyer=normalized(a.author);
  // Similar requests (even identical text) may be separately posted projects;
  // cross-platform author names or duplicated words alone aren't identity.
  if((body.length>=80&&body===normalized(b.body))||(title.length>=24&&title===normalized(b.title)&&buyer.length>=4&&buyer===normalized(b.author)))return "ambiguous";
  return null;
}
