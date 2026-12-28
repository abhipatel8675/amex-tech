import assert from "node:assert/strict";
import { companyFit, activeCompanyLead, freshPost } from "../src/lib/prospects/companyFit.mjs";
for (const example of [
 "I need a Shopify developer to rebuild our store.",
 "Our team needs an agency to build a React Native app.",
 "Looking for a UI/UX designer to redesign our dashboard",
 "Can anyone recommend a GoHighLevel expert?",
 "We need a remote team to automate our CRM",
 "Looking for a developer to build our MVP",
 "We need an AI agent for customer support",
 "I need a chatbot for my website",
 "Seeking quotes for a mobile app redesign",
]) assert.ok(companyFit(example),example);
for (const example of [
 "Genpact is hiring for a Java Developer role!",
 "Case study. We helped a client who said I need a web developer.",
 "A waistband worn through running needs a logo and an app.",
 "Your agency won the project. Who will build it?",
 "We are hiring a remote full-time developer to build a website",
 "Looking for a web developer for an onsite contract",
 "Need a hybrid UI designer",
 "Need an iOS developer. Individuals only",
 "Looking for a freelance web developer to build a WordPress website. Not an agency.",
 "Looking for a developer to build an app. No agencies.",
 "I need a job as a Shopify developer",
 "Are you looking for an AI agent? Book a demo",
 "We offer WordPress development. Contact us today!",
 "If you need a web developer, DM me",
 "Open to work as a React developer",
 "I want to share how to build a website",
 "Our client needed a developer to fix a website",
 "Why you need a website for your business",
]) assert.equal(companyFit(example),false,example);
assert.ok(companyFit("Shopify checkout repair",true));
assert.equal(companyFit("Shopify checkout repair, freelancers only",true),false);
const now=Date.now();
assert.ok(freshPost(now-86400000,now));
for(const d of [now-86400001,now+1,null,"bad"]) assert.equal(freshPost(d,now),false);
const lead={status:"new",body:"Need an AI agent",posted_at:new Date(now).toISOString()};
assert.ok(activeCompanyLead(lead,now));
for (const status of ["filtered","skipped","sent","pending_ai","lost","expired"]) assert.equal(activeCompanyLead({...lead,status},now),false);
for(const ai of [{is_buyer:false},{error:"timeout"}]) assert.equal(activeCompanyLead({...lead,ai},now),false);
