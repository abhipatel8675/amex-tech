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
