import assert from "node:assert/strict";
import {listing,searchFreelancer,terms} from "../src/lib/prospects/freelancer.ts";
const p={id:1,title:"Build app",status:"active",submitdate:Math.floor(Date.now()/1000)-30,seo_url:"app/build-it"};
for(const props of [{title:"Virtual assistant for website"},{title:"Bicycle repair"},{nonpublic:true},{deleted:true},{status:"closed"},{submitdate:1},{seo_url:"../unsafe"}])assert.equal(listing({...p,...props},Date.now()),null);
globalThis.fetch=async url=>url.searchParams.get("query")==="SEO"?new Response("",{status:429}):Response.json({status:"success",result:{projects:[p,p]}});
const snap=await searchFreelancer();
assert.equal(snap.failed,1);assert.equal(snap.items.length,1);assert.equal(snap.items[0].topics.length,terms.length-1);
import {byCompetition,competition} from "../src/lib/prospects/competition.ts";
assert.equal(listing({...p,bid_stats:{bid_count:0}},Date.now()).bidCount,0);
assert.equal(listing(p,Date.now()).bidCount,null);
assert.deepEqual([500,30,null,9,100,0].map(bidCount=>({bidCount})).sort(byCompetition).map(v=>v.bidCount),[0,9,30,100,500,null]);
assert.equal(competition(0).estimate,null);
assert.equal(competition(9).estimate,'10%');
assert.equal(competition(30).estimate,'3.23%');
assert.equal(competition(500).level,'Very high');
assert.equal(competition(null),null);

assert.equal(listing({...p,owner_info:{country:{name:"Italy"}}}, Date.now()).country,"Italy");
assert.equal(listing({...p,currency:{code:"USD"}}, Date.now()).country,"");
const verified=listing({...p,owner_info:{status:{payment_verified:true,deposit_made:false},reputation:{entire_history:{overall:4.8,category_ratings:{payment_prom:4.5}}}}},Date.now());
assert.deepEqual(verified.buyer,{payment:true,deposit:false,identity:null,rating:4.8,promptness:4.5});
assert.equal(listing(p,Date.now()).buyer.payment,null);
assert.equal(listing({...p,owner_info:{reputation:{entire_history:{overall:0}}}},Date.now()).buyer.rating,null);
const hosting={...p,title:"Set Up Hostinger VPS Hosting",preview_description:"I have purchased a Hostinger VPS running Ubuntu"}
assert(terms.includes("VPS"))
assert(listing(hosting,Date.now()))
assert.equal(listing({...hosting,submitdate:1},Date.now()),null)
assert(listing({...hosting,submitdate:1},Date.now(),true))
assert.equal(listing({...hosting,nonpublic:true},Date.now(),true),null)
assert.equal(listing({...hosting,status:"closed"},Date.now(),true),null)

const fullDescription="More details ".repeat(30)+"WordPress Elementor responsive layout"
const expanded=listing({...p,preview_description:"Brief",description:fullDescription}, Date.now())
assert.equal(expanded.brief,fullDescription)
assert.equal(expanded.preview,"Brief")
assert.equal(listing({...p,preview_description:"Short"},Date.now()).brief,"Short")


// Actual Dec 30 alert: public ID and release-time analysis, not a synthetic buyer.
const observed={id:40890574,title:"Gmail Account Recovery Assistance",status:"active",seo_url:"account-management/Gmail-Account-Recovery-Assistance-40890574",submitdate:1798674224,
 preview_description:"I need assistance recovering access to my personal Gmail account after forgetting my password. Pleas",
 description:"I need assistance recovering access to my personal Gmail account after forgetting my password. Please guide me through the legitimate Gmail account recovery process and help identify any available recovery options while keeping my information secure."};
const reportTime=Date.parse("2026-12-30T23:48:00Z");
const {listingExclusion,traceFreelancerId,freelancerQuerySummary}=await import("../src/lib/prospects/freelancer.ts");
assert.equal(listingExclusion(observed,reportTime),"outside_service_keywords");
assert.equal(listingExclusion(observed,reportTime,true),null);
assert.equal(listing(observed,reportTime),null);
let seen=new Set();
const scoped={...p,submitdate:Math.floor(reportTime/1000)-60};
const traced=await searchFreelancer(reportTime,async url=>{
 const q=url.searchParams.get("query");seen.add(q);
 assert.equal(url.searchParams.get("limit"),"50");
 if(q==="SEO")return new Response("",{status:429});
 if(q==="web hosting")return Response.json({status:"success",result:{projects:Array.from({length:50},(_,i)=>({...scoped,id:i+100}))}});
 if(q==="website")return Response.json({status:"success",result:{projects:[observed,scoped,scoped]}});
 if(q==="mobile app")return Response.json({status:"success",result:{projects:[scoped]}});
 return Response.json({status:"success",result:{projects:[]}});
});
assert.equal(seen.size,15);
assert.equal(traced.total,15);
assert.equal(traced.failed,1);
assert.equal(traced.items.length,51);
assert(!traced.items.some(x=>x.id===observed.id));
const traces=traceFreelancerId(traced.queries,observed.id);
assert.deepEqual(traces.find(q=>q.query==="website").matches,[{id:observed.id,rank:1,reason:"outside_service_keywords"}]);
assert.equal(traces.find(q=>q.query==="SEO").status,"rate_limited");
assert.equal(traces.find(q=>q.query==="web hosting").capped,true);
assert.equal(traces.find(q=>q.query==="web hosting").matches.length,0);
assert.equal(freelancerQuerySummary(traced.queries).find(q=>q.query==="website").excluded,1);
