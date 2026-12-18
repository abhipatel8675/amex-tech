export const terms = ["website","mobile app","software development","AI chatbot","AI agent","GoHighLevel","graphic design","Google Ads","Meta Ads","SEO","email marketing","digital marketing"];
type Project = {
  id:number; title:string; status:string; seo_url:string; submitdate:number; preview_description?:string;
  deleted?:boolean;nonpublic?:boolean;type?:string;currency?:{code:string};budget?:{minimum:number;maximum:number};
};
export function listing(p:Project,now:number){
  const posted=p?.submitdate*1000;
  if(!p || !Number.isSafeInteger(p.id)||p.id<=0||p.status!=="active"||p.deleted||p.nonpublic||
    typeof p.title!=="string"||!p.title.trim()||!Number.isFinite(posted)||posted>now||posted<now-86400000||
    typeof p.seo_url!=="string"|| !/^[a-z\d_-]+\/[a-z\d_-]+$/i.test(p.seo_url))return null;
  if(/\b(virtual assistant|data entry|outbound calls?|appointment setter|commission.only|cold call(?:ing|er)?|translation|transcription)\b/i.test(p.title))return null;
  if(!/\b(web(?:site|sites|flow)?|wordpress|woocommerce|shopify|e-?commerce|apps?|mobile|android|ios|flutter|software|saas|crm|dashboard|api|development|developer|react|python|AI|chatbots?|agents?|automation|gohighlevel|highlevel|ghl|funnel|graphic|branding|design(?:er)?|logo|ads?|adwords|advertising|ppc|seo|aeo|geo|marketing|campaigns?|social media)\b/i.test(p.title+" "+(p.preview_description??"")))return null;
  const b=p.budget;
  const budget=b&&Number.isFinite(b.minimum)&&Number.isFinite(b.maximum)&&p.currency?.code?
    b.minimum+"–"+b.maximum+" "+p.currency.code+(p.type==="hourly"?" / hour":""):"";
  return {id:p.id,title:p.title.slice(0,200),brief:typeof p.preview_description==="string"?p.preview_description.slice(0,700):"",
    url:"https://www.freelancer.com/projects/"+p.seo_url,posted,budget};
}
export async function searchFreelancer(){
  const checked=Date.now();
  const found=new Map<number,NonNullable<ReturnType<typeof listing>> & {topics:string[]}>();
  let failed=0;
  for(let i=0;i<terms.length;i+=3){
    await Promise.all(terms.slice(i,i+3).map(async topic=>{
      try{
        const url=new URL("https://www.freelancer.com/api/projects/0.1/projects/active/");
        url.search=new URLSearchParams({query:topic,limit:"20",compact:"true"}).toString();
        const response=await fetch(url,{cache:"no-store",signal:AbortSignal.timeout(5500)});
        if(!response.ok)throw Error();
        const data=await response.json();
        if(data.status!=="success"||!Array.isArray(data.result?.projects))throw Error();
        for(const raw of data.result.projects){
          const item=listing(raw,checked);
          if(!item)continue;
          const previous=found.get(item.id);
          if(previous){if(!previous.topics.includes(topic))previous.topics.push(topic);}
          else found.set(item.id,{...item,topics:[topic]});
        }
      }catch{failed++;}
    }));
  }
  return {checked,failed,total:terms.length,items:Array.from(found.values()).sort((a,b)=>b.posted-a.posted)};
}
