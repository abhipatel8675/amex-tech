import {getCache} from "@vercel/functions";
import {searchFreelancer} from "./freelancer";
type Snapshot=Awaited<ReturnType<typeof searchFreelancer>>;
let running:Promise<Snapshot>|undefined;
async function read(){
  const cache=getCache();
  const key="amex-freelancer-active-v1";
  const last=await cache.get(key).catch(()=>null) as Snapshot|null;
  if(last&&Date.now()-last.checked<(last.failed?300000:900000))return last;
  const next=await searchFreelancer();
  await cache.set(key,next,{ttl:next.failed?300:900,name:"Freelancer projects"}).catch(()=>{});
  return next;
}
export function freelancerFeed(){
  return running??=read().finally(()=>{running=undefined;});
}
