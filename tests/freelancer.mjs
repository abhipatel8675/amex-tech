import assert from "node:assert/strict";
import {listing,searchFreelancer,terms} from "../src/lib/prospects/freelancer.ts";
const p={id:1,title:"Build app",status:"active",submitdate:Math.floor(Date.now()/1000)-30,seo_url:"app/build-it"};
for(const props of [{title:"Virtual assistant for website"},{title:"Bicycle repair"},{nonpublic:true},{deleted:true},{status:"closed"},{submitdate:1},{seo_url:"../unsafe"}])assert.equal(listing({...p,...props},Date.now()),null);
globalThis.fetch=async url=>url.searchParams.get("query")==="SEO"?new Response("",{status:429}):Response.json({status:"success",result:{projects:[p,p]}});
const snap=await searchFreelancer();
assert.equal(snap.failed,1);assert.equal(snap.items.length,1);assert.equal(snap.items[0].topics.length,terms.length-1);
