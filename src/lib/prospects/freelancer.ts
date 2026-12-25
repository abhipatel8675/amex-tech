export const terms = ["VPS","web hosting","DevOps","website","mobile app","software development","AI chatbot","AI agent","GoHighLevel","graphic design","Google Ads","Meta Ads","SEO","email marketing","digital marketing"];
export type Buyer={payment:boolean|null;deposit:boolean|null;identity:boolean|null;rating:number|null;promptness:number|null};
type Project = { owner_info?:{status?:{payment_verified?:boolean;deposit_made?:boolean;identity_verified?:boolean};reputation?:{entire_history?:{overall?:number;category_ratings?:{payment_prom?:number}}};country?:{name?:string}};
  id:number; title:string; status:string; seo_url:string; submitdate:number; preview_description?:string; description?:string;
  bid_stats?:{bid_count?:number};deleted?:boolean;nonpublic?:boolean;type?:string;currency?:{code:string};budget?:{minimum:number;maximum:number};
};
export function listing(p:Project,now:number,byId=false){
  const posted=p?.submitdate*1000;
  if(!p || !Number.isSafeInteger(p.id)||p.id<=0||p.status!=="active"||p.deleted||p.nonpublic||
    typeof p.title!=="string"||!p.title.trim()||!Number.isFinite(posted)||posted>now||(!byId&&posted<now-86400000)||
    typeof p.seo_url!=="string"|| !/^[a-z\d_-]+\/[a-z\d_-]+$/i.test(p.seo_url))return null;
  if(/\b(virtual assistant|data entry|outbound calls?|appointment setter|commission.only|cold call(?:ing|er)?|translation|transcription)\b/i.test(p.title))return null;
  if(!byId&&!/\b(web(?:site|sites|flow)?|vps|hosting|devops|ubuntu|linux|wordpress|woocommerce|shopify|e-?commerce|apps?|mobile|android|ios|flutter|software|saas|crm|dashboard|api|development|developer|react|python|AI|chatbots?|agents?|automation|gohighlevel|highlevel|ghl|funnel|graphic|branding|design(?:er)?|logo|ads?|adwords|advertising|ppc|seo|aeo|geo|marketing|campaigns?|social media)\b/i.test(p.title+" "+(p.preview_description??"")))return null;
  const preview=typeof p.preview_description==="string"?p.preview_description.slice(0,700):"";
  const brief=typeof p.description==="string"&&p.description.trim()?p.description.slice(0,5000):preview;
  const b=p.budget;
  const budget=b&&Number.isFinite(b.minimum)&&Number.isFinite(b.maximum)&&p.currency?.code?
    b.minimum+"–"+b.maximum+" "+p.currency.code+(p.type==="hourly"?" / hour":""):"";
  const count=p.bid_stats?.bid_count;
  const country=p.owner_info?.country?.name;
  const status=p.owner_info?.status, history=p.owner_info?.reputation?.entire_history;
  const flag=(v:unknown)=>typeof v==="boolean"?v:null;
  const score=(n?:number)=>typeof n==="number"&&n>0&&n<=5?Math.round(n*100)/100:null;
  const buyer:Buyer={payment:flag(status?.payment_verified),deposit:flag(status?.deposit_made),identity:flag(status?.identity_verified),rating:score(history?.overall),promptness:score(history?.category_ratings?.payment_prom)};
  return {buyer,country:typeof country==="string"?country.trim().slice(0,90):"",bidCount:typeof count==="number"&&Number.isSafeInteger(count)&&count>=0?count:null,id:p.id,title:p.title.slice(0,200),brief,preview,
    url:"https://www.freelancer.com/projects/"+p.seo_url,posted,budget};
}
export async function searchFreelancer(){
  const checked=Date.now();
  const found=new Map<number,NonNullable<ReturnType<typeof listing>> & {topics:string[]}>();
  let failed=0,fetched=0;
  for(let i=0;i<terms.length;i+=3){
    await Promise.all(terms.slice(i,i+3).map(async topic=>{
      try{
        const url=new URL("https://www.freelancer.com/api/projects/0.1/projects/active/");
        url.search=new URLSearchParams({query:topic,limit:"50",compact:"true",full_description:"true",owner_info:"true"}).toString();
        const response=await fetch(url,{cache:"no-store",signal:AbortSignal.timeout(5500)});
        if(!response.ok)throw Error();
        const data=await response.json();
        if(data.status!=="success"||!Array.isArray(data.result?.projects))throw Error();
        fetched+=data.result.projects.length;for(const raw of data.result.projects){
          const item=listing(raw,checked);
          if(!item)continue;
          const previous=found.get(item.id);
          if(previous){previous.country ||= item.country;if(!previous.topics.includes(topic))previous.topics.push(topic);}
          else found.set(item.id,{...item,topics:[topic]});
        }
      }catch{failed++;}
    }));
  }
  return {checked,fetched,failed,total:terms.length,items:Array.from(found.values()).sort((a,b)=>b.posted-a.posted)};
}
