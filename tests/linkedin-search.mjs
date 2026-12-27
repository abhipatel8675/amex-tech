import assert from "node:assert/strict";
import {mergeSettings} from "../src/lib/prospects/types.ts";
import {apifyInput,normalizeApifyItem,startApifyRun} from "../src/lib/prospects/sources.ts";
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
