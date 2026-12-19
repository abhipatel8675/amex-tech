import assert from "node:assert/strict";
import {proposal} from "../src/lib/prospects/proposal.ts";
const published = ["wavv-ghl-integration","buttercream-bus","whartoncarpetcleaning","aquamarise","dialogix","ultra-windows","fine-eat-ap","wolfe-property","tiancheng-development-group"].map(slug=>({slug,title:slug,shortDesc:"",category:"",tags:[]}));
for (const [text,slug] of [
  ["real estate website","tiancheng-development-group"],
  ["property investment calculator","wolfe-property"],
  ["real estate CRM","wavv-ghl-integration"],
  ["custom CRM for business operations","wavv-ghl-integration"],
  ["food manufacturing website","buttercream-bus"],
  ["Need a plumbing website","whartoncarpetcleaning"],
  ["Looking for Shopify help","aquamarise"],
  ["Need a kitchen recipe app","fine-eat-ap"],
  ["Seeking an AI chatbot","dialogix"],
  ["Quoting and production scheduling","ultra-windows"]
]) {
  const p=proposal(text,published);
  assert.equal(p.url,"https://amextechnology.com/portfolio/"+slug);
  assert.equal(p.body.match(/https:/g).length,1);
  assert.ok(!p.body.includes(p.subject));
  assert.equal(proposal(text,[]),undefined);
  assert.equal(proposal(text+" no links",published),undefined);
}
assert.match(proposal("food manufacturing website",published).body,/mobile bakery/);
assert.equal(proposal("food manufacturing ERP",published),undefined);
assert.equal(proposal("need a plumber",published),undefined);
assert.equal(proposal("no agencies custom CRM",published),undefined);
console.log("Proposal cases passed");
const sample=[{slug:"example",title:"Sample",tags:["Veterinary"],category:"Web",shortDesc:"A veterinary clinic website with pet appointments."}];
assert.equal(proposal("Need a veterinary website", sample).name,"Sample");
assert.equal(proposal("Need a veterinary mobile app",sample),undefined);
assert.equal(proposal("Need a tourism website",sample),undefined);
assert.equal(proposal("Need a veterinary website",[{...sample[0],slug:"../invalid"}]),undefined);
import {pitch} from "../src/lib/prospects/proposal.ts";
assert.match(pitch("Food brand website redesign",published).body,/buttercream-bus/);
assert.match(pitch("custom CRM for business operations",published).body,/wavv-ghl/);
assert.equal(pitch("Flutter app repair for booking crashes",published).url,"");
assert.match(pitch("Google Ads and paid social registration",published).body,/registration still open/);
assert.equal(pitch("Google Ads no pitches",published),undefined);
import {buyerReply} from "../src/lib/prospects/proposal.ts";
for(const text of ["Flutter app debugging","need a CRM","SEO","graphic design","mobile app","GoHighLevel","email marketing","food website","Shopify","AI chatbot","React contract","Google Ads"]){
 const reply=buyerReply(text,published,true);
 assert.ok(reply.body.split(/\s+/).length>=45,text);
 assert.doesNotMatch(reply.body,/amex|our work/i);
 assert.match(reply.body,/Abhi Patel/);
}
assert.match(buyerReply("Flutter app debugging",published,true).body,/reproduce.*test/);
assert.match(buyerReply("custom CRM for business operations",published,false).body,/wavv-ghl/);
assert.equal(buyerReply("website position filled",published,false),undefined);
const repair=buyerReply("Flutter app repair. Fix crashes, login and booking problems using Node.js",published,true);
assert.match(repair.body,/login and booking/);
assert.match(repair.body,/Node.js/);
assert.match(buyerReply("E-commerce website with interactive 3D",published,true).body,/rotate/);
assert.equal(new Set(["B2B digital marketing","Google Ads and paid social agency bids","Google Ads and Meta Ads"].map(t=>buyerReply(t,published,false).body)).size,3);
assert.match(buyerReply("Personal website redesign",[{...sample[0],slug:"zenscroll"}],true).body,/https:\/\/www.zenscrollapp.com/);
assert.match(buyerReply("Google Ads",published,false).body,/amextechnology.com\/portfolio/);
assert.doesNotMatch(buyerReply("Google Ads no links",published,false).body,/https:/);
import {emailBody} from "../src/lib/prospects/buyerMail.ts";
const subjects=new Set();
for(const brief of ["album packaging","poster revision","streetwear","vector artwork","interactive website design","AI agents and workflow automation","nonprofit website","Zoho CRM"]){
 const r=buyerReply(brief,published,true);
 subjects.add(r.subject);
 assert.match(r.email,/^Hi,\n\nI’m Abhi Patel\. .+\n\n[\s\S]+\?\n\nBest,\nAbhi Patel$/);
 assert.equal(emailBody(r.email,"individual"),r.email);
 assert.doesNotMatch(r.email,/amex/i);
}
assert.equal(subjects.size,8);
const company=buyerReply("custom CRM",published,false);
assert.match(company.email,/from Amex Technology\.[\s\S]+wavv-ghl-integration/);
assert.equal(emailBody(company.email,"company"),company.email);
assert.doesNotMatch(emailBody(company.email,"individual"),/amex/i);
assert.match(buyerReply("Zoho CRM",published,true).email,/Wavv/);
assert.match(buyerReply("AI agents and workflow automation",published,true).email,/Dialogix[\s\S]*https:\/\/mydialogix.com/);
assert.doesNotMatch(buyerReply("AI agents no external links",published,true).email,/https:/);
assert.equal(buyerReply("streetwear",published,true).hasSample,false);
