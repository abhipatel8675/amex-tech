import {leadsDb} from "@/lib/leads";
import {linkedInFinished} from "@/lib/prospects/engine";
import {apifyEnabled} from "@/lib/prospects/sources";

export const maxDuration=60;
export async function POST(req:Request){
  const secret=process.env.APIFY_LINKEDIN_WEBHOOK_SECRET;
  if(!secret || !apifyEnabled("linkedin") || req.headers.get("authorization")!=="Bearer "+secret)
    return new Response(null,{status:403});
  const event=await req.json().catch(()=>null);
  const id=event?.eventData?.actorRunId;
  if(event?.eventType!=="ACTOR.RUN.SUCCEEDED"||typeof id!=="string"||!/^[a-zA-Z0-9_-]{1,80}$/.test(id))
    return new Response(null,{status:400});
  const db=leadsDb();
  if(!db)return new Response(null,{status:503});
  try{
    await linkedInFinished(db,id);
    return new Response(null,{status:204});
  }catch{return new Response(null,{status:503});}
}
