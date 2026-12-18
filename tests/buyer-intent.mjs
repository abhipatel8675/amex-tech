import assert from "node:assert/strict";
import {analyzeRequest,initialReview} from "../src/lib/prospects/intent.ts";
for(const [input,service] of [
 ["Looking for a Go High Level expert","GoHighLevel"],
 ["Hiring a GHL contractor","GoHighLevel"],
 ["I need a website for my plumbing business","Websites"],
 ["Can someone build a Shopify site?","Online store"],
 ["Seeking an iOS developer","Apps"],
 ["We need an AI chatbot","AI and automation"],
 ["Looking for a local SEO expert","Marketing"],
 ["Python developer needed","Software"]
]){
 const r=analyzeRequest(input);
 assert.equal(r.service,service);assert(r.explicit,input);assert(r.draft.endsWith("?"));
}
for(const input of ["The website should let us edit if needed","For hire: I build websites","Do I need a website?","We don't need a website","Need a website for your local business? I design websites","Looking for a job as a web developer","I need to finish my website","We need a developer, unpaid","I need a website where I can post photos","No longer hiring a web developer"]){
 assert.equal(analyzeRequest(input).explicit,false,input);
}
assert(analyzeRequest("Hiring web developer, paid $500 this week").score>analyzeRequest("Hiring web developer").score);
assert.equal(initialReview("GHL setup",null,"jobboard").score,6);
console.log("Buyer classification, exclusions, ranking and drafts passed");
assert.ok(analyzeRequest("I'm a freelance designer. Is anyone looking for a freelancer to help with WordPress? Email me at studio@company.test").blocked);
assert.ok(!analyzeRequest("I am looking for a freelance designer to build a WordPress website").blocked);
for(const post of ["Looking for a website developer in Lagos","Hiring an app developer in Canada","Looking for someone to build an app in Manila","Need an app built in São Paulo"])assert.ok(analyzeRequest(post).explicit,post);
for(const title of ["Freelance Visual Designer","Contract Programmatic Director","Frontend Developer"]){
 const row=initialReview(title,null,"jobboard");
 assert.equal(typeof row.ai,"object");
 assert.ok(row.ai);
}
for(const s of ["When did you last need a website change?","Need a WordPress theme? Use coupon code FLASH","Need a website? Book your free session"])assert.equal(analyzeRequest(s).blocked,true);
