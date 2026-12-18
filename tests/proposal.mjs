import assert from "node:assert/strict";
import {proposal} from "../src/lib/prospects/proposal.ts";
const published = ["wavv-ghl-integration","buttercream-bus","whartoncarpetcleaning","aquamarise","dialogix","ultra-windows","fine-eat-ap"];
for (const [text,slug] of [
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
