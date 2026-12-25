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
