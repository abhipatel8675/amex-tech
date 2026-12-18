import { ImapFlow } from "imapflow";
import type { SupabaseClient } from "@supabase/supabase-js";

export function alertsDue(checked:string,now=Date.now()){
  return !Number.isFinite(Date.parse(checked)) || now-Date.parse(checked)>=7200000;
}

// Read delivery timestamps only. Never request bodies, listing text or relay addresses.
export async function alertTimes(client: Pick<ImapFlow,"mailboxOpen"|"search"|"fetchAll">,now=Date.now()){
  await client.mailboxOpen("INBOX",{readOnly:true});
  const since=now-7*86400000;
  const ids=await client.search({from:"@craigslist.org",or:[{from:"alert"},{subject:"alert"},{subject:"saved search"}],since:new Date(since)},{uid:true});
  if(!ids)throw Error("Search unavailable");
  if(!ids.length)return [];
  const rows=await client.fetchAll(ids,{internalDate:true},{uid:true});
  return rows.map(r=>Date.parse(String(r.internalDate))).filter(n=>n>=since&&n<=now).sort((a,b)=>b-a);
}

export async function checkAlerts(db:SupabaseClient){
  const {data:row,error}=await db.from("prospect_settings").select("data,updated_at").eq("id",1).maybeSingle();
  if(error||!alertsDue(row?.data?.alerts?.checkedAt))return;
  const checkedAt=new Date().toISOString();
  const alerts={checkedAt,ok:false,count:0,latest:""};
  const pass=process.env.BUYER_ZOHO_APP_PASSWORD;
  if(pass){
    const client=new ImapFlow({host:"imappro.zoho.in",port:993,secure:true,auth:{user:"abhi@amextech.org",pass},logger:false,connectionTimeout:5000,socketTimeout:7000,greetingTimeout:5000});
    client.on("error",()=>client.close());
    const timer=setTimeout(()=>client.close(),12000);
    try{
      await client.connect();
      const times=await alertTimes(client);
      alerts.count=times.length;
      alerts.latest=times.length?new Date(times[0]).toISOString():"";
      alerts.ok=true;
    }catch{ /* Keep connection errors out of logs and team responses. */ }
    finally{clearTimeout(timer);client.close();}
  }
  const values={data:{...row?.data,alerts},updated_at:checkedAt};
  const saved=row?await db.from("prospect_settings").update(values).eq("id",1).eq("updated_at",row.updated_at)
    :await db.from("prospect_settings").insert({id:1,...values});
  if(saved.error)throw Error("Could not save alert check");
}
