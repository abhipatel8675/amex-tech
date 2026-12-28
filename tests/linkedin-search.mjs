import assert from "node:assert/strict";
import {mergeSettings} from "../src/lib/prospects/types.ts";
import {apifyInput,normalizeApifyItem,startApifyRun} from "../src/lib/prospects/sources.ts";
import { isLinkedInContract, LINKEDIN_CONTRACT_HOURS } from "../src/lib/prospects/linkedinContracts.mjs";
const s=mergeSettings({linkedin:{queries:["looking for a developer","need a web developer"]}});
const queries=new Set();
for(let n=0;n<4;n++){
 const input=apifyInput("linkedin",s,n*180*60000);
 assert.equal(input.searchQueries.length,1);
 assert.equal(input.maxPosts,10);
 assert.equal(input.postedLimit,"24h");
 queries.add(input.searchQueries[0]);
}
assert.equal(queries.size,4);
assert.deepEqual(mergeSettings({linkedin:{queries:["custom"]}}).linkedin.queries,["custom"]);
const post={content:"Hiring a graphic designer",linkedinUrl:"https://www.linkedin.com/posts/example-123/?test=1",author:{name:"Example"},postedAt:{timestamp:Date.now()}};
const result=normalizeApifyItem("linkedin",post);
assert.equal(result.url,"https://www.linkedin.com/posts/example-123");
assert.equal(result.body,post.content);
assert.equal(result.author,"Example");
assert.equal(result.posted_at,new Date(post.postedAt.timestamp).toISOString());
assert.equal(normalizeApifyItem("linkedin",{...post,linkedinUrl:"https://example.com/posts/example"}),null);
const now = Date.now();
const contractPost = normalizeApifyItem("linkedin", {
  ...post,
  content: "Actively hiring Frontend Engineers (Fully Remote)! $65–$120/hour. React and TypeScript. Flexible ad hoc contract. Application link in first comment.",
  postedAt: { timestamp: now - 4 * 24 * 3600000 },
});
assert.ok(isLinkedInContract(contractPost.body));
const ageHours = (now - Date.parse(contractPost.posted_at)) / 3600000;
assert.ok(ageHours > 24 && ageHours < LINKEDIN_CONTRACT_HOURS);
const contractInput = apifyInput("linkedin", mergeSettings({ linkedin: { maxPosts: 50 } }), now, "contract");
assert.equal(contractInput.postedLimit, "24h");
assert.equal(contractInput.sortBy, "date");
assert.equal(contractInput.maxPosts, 10);
assert.equal(contractInput.searchQueries.length, 1);
assert.match(contractInput.searchQueries[0], /frontend engineer/);
assert.ok(!isLinkedInContract("Hiring a full-time employee, remote TypeScript engineer. No contracts."));
assert.ok(!isLinkedInContract("Hiring an unpaid React freelancer, fully remote."));
assert.ok(!isLinkedInContract("Open to work as a remote React contract engineer. Hire me!"));
assert.ok(!isLinkedInContract("Hiring a TypeScript contractor, onsite only."));
assert.ok(!isLinkedInContract("Hiring for a remote frontend contract. Role filled."));
process.env.APIFY_LINKEDIN_APPROVED="false";
await assert.rejects(startApifyRun("linkedin",s.linkedin.actor,{}),/paused/);

import {collectApifyRun} from "../src/lib/prospects/sources.ts";
const originalFetch=globalThis.fetch;
try{
 const run={data:{status:"SUCCEEDED",defaultDatasetId:"fixture"}};
 const responses=[run,[post],run,{error:"forbidden"}];
 globalThis.fetch=async()=>Response.json(responses.shift());
 const success=await collectApifyRun("fixture");
 assert.deepEqual(success.items,[post]);
 await assert.rejects(collectApifyRun("fixture"),/dataset unavailable/);
}finally{globalThis.fetch=originalFetch;}

try {
  process.env.APIFY_LINKEDIN_APPROVED = "true";
  process.env.APIFY_LINKEDIN_TOKEN = "fixture-linkedin";
  process.env.APIFY_TOKEN = "fixture-existing";
  globalThis.fetch = async (url, options) => {
    assert.equal(url.searchParams.get("maxTotalChargeUsd"), "0.05");
    assert.equal(url.searchParams.get("restartOnError"), "false");
    assert.equal(options.headers.Authorization, "Bearer fixture-linkedin");
    return Response.json({data: {id: "fixture"}});
  };
  assert.equal(await startApifyRun("linkedin", s.linkedin.actor, apifyInput("linkedin", s), 0.05), "fixture");
} finally {
  globalThis.fetch = originalFetch;
  delete process.env.APIFY_LINKEDIN_TOKEN;
  delete process.env.APIFY_LINKEDIN_APPROVED;
  delete process.env.APIFY_TOKEN;
}

const { linkedInProfile, isRemoteHiring } = await import("../src/lib/prospects/linkedinReactions.mjs");
const { normalizeLinkedInReaction } = await import("../src/lib/prospects/sources.ts");
assert.equal(linkedInProfile("https://in.linkedin.com/in/example/recent-activity/reactions/?trk=test"), "https://www.linkedin.com/in/example");
assert.equal(linkedInProfile("https://linkedin.com.example.org/in/example"), null);
assert.equal(linkedInProfile("https://www.linkedin.com/posts/example"), null);
const likedPost = normalizeLinkedInReaction({
  action: "Example likes this",
  actor: { name: "Example reactor" },
  post: {
    ...post,
    content: "Front-end developer hiring. Location: Remote worldwide. Type: Full-time. Apply here.",
    author: { name: "Example recruiter" },
  },
});
assert.equal(likedPost.author, "Example recruiter");
assert.ok(isRemoteHiring(likedPost.body));
assert.ok(!isLinkedInContract(likedPost.body));
assert.ok(!isRemoteHiring("I am open to work as a remote React developer. Hire me."));
assert.ok(!isRemoteHiring("Hiring a backend developer. Onsite only."));
assert.equal(normalizeLinkedInReaction({ action: "Example likes this" }), null);

const custom = (skill, intent="") => apifyInput("linkedin", s, now, "buyer", {skill, intent});
assert.deepEqual(custom(" web developer ").searchQueries, ['("looking for" OR need OR seeking OR recommend) AND "web developer"']);
assert.deepEqual(custom("Java developer", "Hiring").searchQueries, ['"Hiring" AND "Java developer"']);
assert.equal(custom("Design").postedLimit, "24h");
assert.equal(custom("Design").sortBy, "date");
assert.throws(()=>custom("   "));
assert.throws(()=>custom("x".repeat(91)));
assert.throws(()=>custom("web developer","unexpected"));
assert.throws(()=>custom(null));

const filtered = overrides => apifyInput("linkedin", s, now, "buyer", {
  skill:"web developer", intent:"Hiring", workplace:"Remote", jobType:"Contract", location:"New York", ...overrides
});
assert.deepEqual(filtered({}).searchQueries, ['"Hiring" AND "web developer" AND "Remote" AND "Contract" AND "New York"']);
assert.equal(filtered({}).postedLimit, "24h");
assert.equal(filtered({}).maxPosts, 10);
assert.match(filtered({workplace:"On-site"}).searchQueries[0], /On-site/);
assert.equal(filtered({intent:"Contract"}).searchQueries[0].match(/Contract/g).length,1);
for(const bad of [{workplace:"Office"},{jobType:"Unknown"},{location:"x".repeat(61)},{location:3}])
  assert.throws(()=>filtered(bad));

const { services, defaultTerms, serviceSearch } = await import("../src/lib/prospects/linkedInService.mjs");
const allTerms = {...defaultTerms, preset:"all", skill:"", workplace:"Remote", location:"Canada"};
const allInput = apifyInput("linkedin", s, now, "buyer", allTerms);
assert.equal(allInput.searchQueries.length,10);
assert.equal(allInput.maxPosts,1);
assert.equal(allInput.postedLimit,"24h");
for(const query of allInput.searchQueries) assert.match(query,/AND "Remote" AND "Canada"$/);
for(const service of services){
  const one = serviceSearch({...allTerms,preset:service.label},10);
  assert.equal(one.searchQueries.length,1);
  assert.equal(one.maxPosts,10);
  const rotated = service.words.flatMap((_,hour)=>serviceSearch(allTerms,10,hour*3600000).searchQueries);
  for(const keyword of service.words) assert.ok(rotated.some(q=>q.includes('"'+keyword+'"')));
}
for(const limit of [1,3,5,8,10,50]){
  const run = serviceSearch(allTerms,limit);
  assert.ok(run.maxPosts>0 && run.searchQueries.length*run.maxPosts<=Math.min(10,limit));
}
assert.throws(()=>serviceSearch({...allTerms,preset:"unknown"},10));
assert.throws(()=>serviceSearch(allTerms,0));

const {requestWords, workplaces, jobTypes, projectPriority} = await import("../src/lib/prospects/linkedInService.mjs");
function checkQuery(q) {
  assert.ok(q.length<=500 && q.trim());
  assert.ok((q.match(/\b(?:OR|AND|NOT)\b/g)??[]).length<=5,q);
}
for(const q of [...queries,...contractInput.searchQueries,...mergeSettings({}).linkedin.queries])checkQuery(q);
let checks=0;
for (const preset of ["","all",...services.map(s=>s.label)])
for (const intent of ["",...requestWords])
for (const workplace of ["",...workplaces])
for (const jobType of ["",...jobTypes])
for (const location of ["","New York"]) {
  const input = apifyInput("linkedin",s,now,"buyer",{preset,skill:"web developer",intent,workplace,jobType,location});
  assert.ok(input.searchQueries.length*input.maxPosts<=10);
  for (const q of input.searchQueries) {
    checkQuery(q);
    for (const word of [intent,workplace,jobType,location].filter(Boolean)) assert.ok(q.includes('"'+word+'"'),q);
  }
  checks++;
}
assert.ok(projectPriority("I need an agency to rebuild my store") > projectPriority("We are hiring a full-time developer"));
assert.ok(projectPriority("We are looking for a freelancer to build a CRM") > projectPriority("Open to work as a freelancer"));
console.log(checks,"service and filter combinations passed");
const {companyFit:isClientRequest} = await import("../src/lib/prospects/companyFit.mjs");
for (const text of [
 "Hiring Senior R&D Electrical Engineer to develop power distribution equipment",
 "Hiring Clinical Nurse I - Nursing Float Pool",
 "We're hiring 2 SDRs for a business funding offer. Experience with GHL required.",
 "We're hiring a freelance video editor!",
 "Are you looking for a web developer? We offer services.",
 "Looking for a full-time graphic designer",
]) assert.equal(isClientRequest(text),false,text);
for (const text of ["We need a Shopify developer","Looking for a UI/UX designer","Can anyone recommend a digital agency?","Need help automating order tracking","GHL expert needed"]) assert.ok(isClientRequest(text),text);
for(let hour=0;hour<10;hour++){
 const expanded=apifyInput("linkedin",s,hour*3600000,"buyer",{...defaultTerms,preset:"all",extended:true});
 assert.equal(expanded.postedLimit,"24h");
 assert.equal(expanded.maxPosts,2);
 assert.equal(expanded.searchQueries.length,10);
 for(const query of expanded.searchQueries) {
   checkQuery(query);
   for(const phrase of query.matchAll(/"([^"]+)"/g)) assert.ok(isClientRequest(phrase[1]),phrase[1]);
 }
}
