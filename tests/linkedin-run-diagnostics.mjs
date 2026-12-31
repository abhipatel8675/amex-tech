import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import {normalizeApifyItem,normalizeLinkedInReaction} from "../src/lib/prospects/sources.ts";
import * as identity from "../src/lib/prospects/opportunityIdentity.ts";
import {companyFit,freshPost} from "../src/lib/prospects/companyFit.mjs";

const makeEngine=(overrides={})=>{
 const code=ts.transpileModule(readFileSync("src/lib/prospects/engine.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
 const exports={};
 const deps={
   "./opportunityIdentity":identity,
   "./companyFit.mjs":{companyFit,freshPost},
   "./linkedinReactions.mjs":{isRemoteHiring:()=>true,linkedInProfile:()=>null,LINKEDIN_REACTIONS:"reactions"},
   "./linkedinContracts.mjs":{isLinkedInContract:()=>true,LINKEDIN_CONTRACTS:"contracts"},
   "./intent":{analyzeRequest:()=>({explicit:true,blocked:false}),initialReview:()=>({})},
   "./types":{mergeSettings:()=>({linkedin:{enabled:true,pricePerItem:.002},exclude:[],keywords:[]})},
   "./ai":{aiConfigured:()=>false,classifyProspect:()=>{throw Error("unused")},ScreeningUnavailable:class extends Error{}},
   "./sources":{apifyEnabled:()=>true,normalizeApifyItem,normalizeLinkedInReaction,collectApifyRun:()=>{throw Error("unexpected provider call")}},
   ...overrides
 };
 new Function("exports","require",code)(exports,key=>deps[key]??{});
 return exports;
};

// Query-aware in-memory Supabase fixture checks table, operation, filters and the
// actual rows matched. No mock production credentials or calls.
function fakeDb(tables,legacy=false){
 let sequence=0;
 const query=table=>{
   let mode="select", values, fields="*", options={}, conditions=[], maximum=Infinity;
   const matches=row=>conditions.every(f=>f(row));
   const project=row=>fields==="*"?{...row}:Object.fromEntries(fields.split(",").map(k=>[k,row[k]]));
   const result=()=>{
     if(legacy&&fields.includes("screening_retry_at"))return {data:null,error:{code:"42703",message:"missing column"}};
     if(legacy&&values){const all=Array.isArray(values)?values:[values];for(const v of all)for(const key of ["discovery_run_id","screening_retry_at","manual_feedback","qualified_at","visible_at","diagnostics","finished_at","search_criteria"])assert.ok(!(key in v),"legacy schema must not write new column "+key);}
     const rows=tables[table];assert.ok(rows,"unexpected table "+table);
     const found=rows.filter(matches).slice(0,maximum);
     if(mode==="upsert"){
       const inserted=[];
       for(const raw of values){if(rows.some(row=>row.url===raw.url))continue;const row={id:"new-"+(++sequence),...raw};rows.push(row);inserted.push(project(row));}
       return {data:inserted,error:null};
     }
     if(mode==="update"){for(const row of found)Object.assign(row,values);return {data:found.map(project),error:null};}
     if(mode==="insert"){const row={id:"run-"+(++sequence),...values};rows.push(row);return {data:[project(row)],error:null};}
     return {data:options.head?null:found.map(project),count:options.count==="exact"?found.length:null,error:null};
   };
   return {
     select(f,o){fields=f;options=o??{};return this},
     eq(k,v){conditions.push(r=>r[k]===v);return this},
     in(k,v){conditions.push(r=>v.includes(r[k]));return this},
     gte(k,v){conditions.push(r=>r[k]>=v);return this},
     or(s){assert.match(s,/screening_retry_at\.is\.null,screening_retry_at\.lte\./);const date=s.split("screening_retry_at.lte.")[1];conditions.push(r=>!r.screening_retry_at||r.screening_retry_at<=date);return this},
     order(){return this},
     limit(n){maximum=n;return this},
     upsert(v,o){assert.equal(table,"prospects");assert.equal(o.onConflict,"url");assert.equal(o.ignoreDuplicates,true);mode="upsert";values=v;return this},
     update(v){mode="update";values=v;return this},
     insert(v){mode="insert";values=v;return this},
     maybeSingle(){const r=result();return Promise.resolve({...r,data:r.data?.[0]??null})},
     single(){return this.maybeSingle()},
     then(resolve,reject){return Promise.resolve(result()).then(resolve,reject)}
   };
 };
 return {from:query};
}

test("actual run cohort reconciles duplicate provider IDs, existing URLs, dates and eligibility",async()=>{
 const now=Date.now(),buyer="Looking for a freelance WordPress developer to build a website.";
 const post=(id,url,ts=now,body=buyer)=>({id,linkedinUrl:"https://www.linkedin.com/posts/"+url,content:body,postedAt:{timestamp:ts}});
 const items=[
   post("new-id","fresh"),post("new-id","same-id-other-url"),
   post("existing-id","other-existing-url"),post("other-id","existing-url"),
   post("old","stale",now-86400001),post("future","future",now+100000),
   post("missing","missing","unknown"),
   post("blocked","blocked",now,"Offering my services. Hire me for a website."),
   {linkedinUrl:"invalid",postedAt:now},
   post("second-new","fresh-two",String(now-1000))
 ];
 const tables={prospects:[
  {id:"historical",platform:"linkedin",external_id:"existing-id",url:"https://www.linkedin.com/posts/existing-url",discovery_run_id:null,status:"new"}
 ],prospect_settings:[],prospect_runs:[{id:"current-run",source:"linkedin",apify_run_id:"provider-run",status:"running",search_kind:"buyer"}]};
 const engine=makeEngine({"./sources":{apifyEnabled:()=>true,normalizeApifyItem,normalizeLinkedInReaction,collectApifyRun:async(id,source)=>{
   assert.equal(id,"provider-run");assert.equal(source,"linkedin");return {status:"done",items,usageUsd:.02};
 }}});
 const db=fakeDb(tables);
 await engine.linkedInFinished(db,"provider-run");
 const run=tables.prospect_runs[0];
 assert.equal(run.found,10);assert.equal(run.kept,2);assert.equal(run.status,"done");
 assert.deepEqual(run.diagnostics,{returned:10,normalized:9,rejected:5,staleOrUnknownDate:3,outsideScope:1,duplicateInRun:1,duplicateExisting:2,saved:2});
 assert.equal(tables.prospects.length,3);
 assert.equal(tables.prospects[0].discovery_run_id,null,"historic attribution must remain unknown");
 for(const row of tables.prospects.slice(1)){assert.equal(row.discovery_run_id,"current-run");assert.ok(row.discovered_at);assert.ok(row.visible_at);}
 await engine.linkedInFinished(db,"provider-run");
 assert.equal(tables.prospects.length,3);
});

test("a transient screening error remains pending, waits, then records the actual verdict and timestamps",async()=>{
 class ScreeningUnavailable extends Error{}
 let reject=true,calls=0;
 const engine=makeEngine({"./ai":{ScreeningUnavailable,aiConfigured:()=>true,classifyProspect:async()=>{calls++;if(reject)throw Error("temporarily unavailable");return {ai:{is_buyer:true},score:8};}}});
 const post={id:"p",origin:"auto",platform:"linkedin",status:"pending_ai",ai_attempts:2,ai:{}};
 const db=fakeDb({prospects:[post]});
 assert.equal(await engine.classifyPending(db,{projects:[]},Date.now()+30000,"linkedin"),0);
 assert.equal(post.status,"pending_ai");assert.equal(post.ai_attempts,3);assert.ok(Date.parse(post.screening_retry_at)>Date.now());
 assert.equal(await engine.classifyPending(db,{},Date.now()+30000,"linkedin"),0);assert.equal(calls,1);
 reject=false;post.screening_retry_at=new Date(Date.now()-1000).toISOString();
 assert.equal(await engine.classifyPending(db,{},Date.now()+30000,"linkedin"),1);
 assert.equal(post.status,"new");assert.equal(post.screening_retry_at,null);assert.ok(post.qualified_at);assert.ok(post.visible_at);assert.equal(post.ai.error,undefined);
});


test("unmigrated database retains pending leads and never writes new columns",async()=>{
 let calls=0,fail=true;
 const engine=makeEngine({"./ai":{aiConfigured:()=>true,ScreeningUnavailable:class extends Error{},classifyProspect:async()=>{calls++;if(fail)throw Error("temporary failure");return {ai:{is_buyer:true},score:8};}}});
 const post={id:"legacy",origin:"auto",platform:"linkedin",status:"pending_ai",ai_attempts:0,ai:{}};
 const db=fakeDb({prospects:[post]},true);
 assert.equal(await engine.diagnosticsAvailable(db),false);
 assert.equal(await engine.classifyPending(db,{},Date.now()+30000),0);
 assert.equal(post.status,"pending_ai");assert.equal(calls,1);
 fail=false;
 assert.equal(await engine.classifyPending(db,{},Date.now()+30000),1);
 assert.equal(post.status,"new");assert.equal(post.qualified_at,undefined);
});
