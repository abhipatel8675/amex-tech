import assert from "node:assert/strict";
import {verifyApify,startApifyRun,apifyEnabled} from "../src/lib/prospects/sources.ts";
delete process.env.APIFY_X_APPROVED;
delete process.env.APIFY_LINKEDIN_APPROVED;
process.env.APIFY_TOKEN="mock-connection";
let calls=0;
globalThis.fetch=async (url,opts)=>{
  calls++;
  assert.ok(!url.includes("mock-connection")&&!url.includes("token="));
  assert.equal(opts.headers.Authorization,"Bearer mock-connection");
  return Response.json({data:{}});
};
assert.match(await verifyApify(),/Connected/);
for(const provider of ["x","linkedin"]){
  assert.equal(apifyEnabled(provider),false);
  await assert.rejects(startApifyRun(provider,"mock",{}),/paused/);
}
assert.equal(calls,1);
