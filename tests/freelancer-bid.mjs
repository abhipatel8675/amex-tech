import assert from "node:assert/strict";
import { utimesSync, existsSync, readdirSync, readFileSync, mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import ts from "typescript";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const root = mkdtempSync(path.join(tmpdir(), "amex-bid-test-"));
const file = path.join(root, ".bid-review/234.json");
mkdirSync(path.dirname(file));
const source = readFileSync(
  "src/app/dashboard/dev/pipeline/freelancer/route.ts",
  "utf8"
);
const js = ts.transpileModule(source, {
  compilerOptions: {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.CommonJS,
    esModuleInterop: true,
  },
}).outputText;
function pipelineModule(file,load=require){
  const output={};
  const code=ts.transpileModule(readFileSync("src/app/dashboard/dev/pipeline/"+file+".ts","utf8"),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText;
  new Function("require","exports",code)(load,output);
  return output;
}
const records=pipelineModule("review/records");
const service=pipelineModule("insights/service",k=>k==="../review/daily"?pipelineModule("review/daily"):require(k));
let role = "dev",
  submitted = 0;
const draft = {
  stage: "Reviewed",
  amount: 280,
  period: 3,
  version: 1,
  description: "Example project proposal for testing only. ".repeat(4).trim(),
};
const save = () => writeFileSync(file, JSON.stringify(draft));
save();
const project = {
  id: 234,
  status: "active",
  type: "fixed",
  currency: { code: "USD" },
  title: "Demo",
  budget: { minimum: 100, maximum: 500 },
};
let connected = 11;
let failProjectLookup = false;
let history = false, match = false,
  failure = "";
async function fakeFetch(url, init) {
  assert.equal(init.headers["Freelancer-OAuth-V1"], "mock");
  let result;
  if (url.endsWith("/self/")) result = { id: connected, username: "test" };
  else if (url.includes("/bids/?")) {
    assert.equal(init.method, "GET");
    if (failProjectLookup && url.includes("projects%5B%5D")) throw Error("offline");
    if (url.includes("bidders%5B%5D"))
      return Response.json({
        status: "success",
        result: {
          bids: [
            ...(connected === 22 && match ? [{...draft, id: 88, project_id: 235, bidder_id: 22, amount: 350}] : []),
            { ...draft, id: 87, project_id: 235, bidder_id: match || (history && !url.includes("projects%5B%5D")) ? 11 : 33 },
          ],
        },
      });
    assert.equal(new URL(url).searchParams.get("projects[]"), "234");
    result = {
      bids: [
        { project_id: 234, bidder_id: 11, amount: 1, period: 1 },
        { project_id: 234, amount: 150, period: 5 },
        { project_id: 234, amount: 300, period: 2 },
        { project_id: 234, amount: 1, period: 1, retracted: true },
        { project_id: 4, amount: 1, period: 1 },
      ],
    };
  } else if (url.endsWith("/bids/")) {
    submitted++;
    if (failure)
      return Response.json(
        { status: "error", error_code: failure },
        { status: 400 }
      );
    assert.equal(init.method, "POST");
    result = { ...JSON.parse(init.body), id: 8 };
  } else result = project;
  return Response.json({ result, status: "success" });
}
const api = {};
const reloadRoute = () =>
  new Function("require", "exports", "fetch", "process", js)(
    (key) =>
      key === "../review/records" ? records : key === "../hosted" ? {hosted:false,workspace:fn=>fn({dir:path.join(root,".bid-review"),commit:async()=>{}})} : key === "@/lib/access"
        ? { currentUser: async () => ({ role }) }
        : key === "@/lib/localOutreach"
        ? { localReview: true }
        : key === "../insights/service" ? service : require(key),
    api,
    fakeFetch,
    { cwd: () => path.join(root, "Website") }
  );
reloadRoute();
let cookie = "";
async function post(data, origin = "http://localhost:3000") {
  const res = await api.POST({
    headers: new Headers({
      host: "localhost:3000",
      origin,
      "content-type": "application/json",
    }),
    cookies: { get: () => ({ value: cookie }) },
    json: async () => data,
  });
  const session = res.cookies.get("amex_fln_local");
  if (session) cookie = session.value;
  return { status: res.status, ...(await res.json()) };
}
const connect = { action: "connect", token: "mock" },
  review = { action: "review", id: 234, ...draft };
assert.equal((await post(connect, "http://example.com")).status, 403);
role = "sales";
assert.equal((await post(connect)).status, 403);
role = "dev";
assert.equal((await post(review)).status, 401);
assert.equal((await post(connect)).name, "test");
reloadRoute();
assert.equal((await post({ action: "status" })).name, "test");
assert.equal((await post({ ...review, amount: 900 })).status, 400);
assert.deepEqual(await post({ action: "compare", id: 234 }), {
  status: 200,
  count: 2,
  currency: "USD",
  amount: 150,
  amountDays: 5,
  days: 2,
  daysAmount: 300,
  median:225, medianDays:3.5,
});
assert.equal(submitted, 0);
assert.equal((await post({ ...review, version: undefined, fresh: true, amount: 100 })).status,409);
project.id = 1237;
assert.equal((await post({ ...review, id: 1237, version: undefined, fresh: true, amount: 120 })).status,409);
const quick = await post({ ...review, id: 1237, version: undefined, fresh: true, amount: 100 });
assert.ok(quick.nonce);
writeFileSync(path.join(root, ".bid-review/1237.json"), JSON.stringify({...draft,id:1237}));
assert.equal((await post({action:"submit",nonce:quick.nonce,confirm:true})).status,409);
assert.equal(submitted,0);
project.id = 234;
const first = await post(review);
assert.ok(first.nonce);
const submit = { action: "submit", nonce: first.nonce, confirm: true };
assert.equal((await post({ ...submit, confirm: false })).status, 400);
draft.version++;
save();
assert.equal((await post(submit)).status, 400);
assert.equal(submitted, 0);
const next = await post({ ...review, version: 2 });
submit.nonce = next.nonce;
assert.equal((await post(submit)).success, true);
assert.equal((await post(submit)).status, 400);
assert.equal(submitted, 1);
assert.equal(JSON.parse(readFileSync(file, "utf8")).stage, "Submitted");
project.type = "hourly";
project.id = 235;
const hourly = { ...review, id: 235, version: undefined, hourly: true };
assert.equal((await post({ ...hourly, hourly: false })).status, 400);
const preview = await post(hourly);
assert.equal(preview.hourly, true);
assert.equal(preview.bid.milestone_percentage, 0);
failure = "BID_LIMIT_EXCEEDED";
assert.equal((await post({ ...submit, nonce: preview.nonce })).status, 422);
failure = "UNKNOWN";
const retry = await post(hourly);
assert.ok(retry.nonce);
assert.ok((await post({ ...submit, nonce: retry.nonce })).error);
assert.equal((await post(hourly)).status, 400);
const verify = { action: "verify", id: 235 };
assert.equal((await post(verify)).found, false);
const restore = { action: "restore", id: 235, checkedOnFreelancer: true };
const receipt = path.join(root, ".bid-review/attempt-11-235");
assert.equal((await post(restore)).status, 409); // too recent
utimesSync(receipt, new Date(0), new Date(0));
assert.equal((await post(verify)).canRestore, false); // wrong account
history = true;
assert.equal((await post(restore)).found, true); // account-only match
assert.equal((await post(restore)).status, 409);
assert.equal(submitted, 3);
history = false;
project.id = 236;
const other = { ...hourly, id: 236 };
const otherReceipt = path.join(root, ".bid-review/attempt-11-236");
writeFileSync(otherReceipt, JSON.stringify({ pending: true, bid: other }));
utimesSync(otherReceipt, new Date(0), new Date(0));
match = true; // history contains an unrelated bid from this account
assert.equal((await post({ ...verify, id: 236 })).canRestore, true);
assert.equal((await post({ action: "restore", id: 236 })).status, 400);
assert.equal(existsSync(otherReceipt), true);
assert.equal((await post({ ...restore, id: 236 })).restored, true);
assert.equal(existsSync(otherReceipt), false);
assert.ok(readdirSync(path.dirname(file)).some((f) => f.startsWith("archived-11-236-")));
const recovered = JSON.parse(readFileSync(path.join(root, ".bid-review/bid-11-236.json"), "utf8"));
assert.equal(recovered.stage, "Draft");
assert.equal(recovered.description, draft.description);
assert.equal(submitted, 3);
project.id = 235;
match = true;
assert.equal((await post(verify)).found, true);
assert.equal(submitted, 3);
const settings={action:"limits",account:11,cap:0,balance:7};
assert.equal((await post({...settings,account:12})).status,409);
assert.equal((await post({...settings,cap:-1})).status,400);
assert.equal((await post({...settings,balance:1.5})).status,400);
assert.equal((await post(settings)).saved,true);
project.id=237;
const paused=await post({...hourly,id:237});
assert.ok(paused.nonce);
assert.equal((await post({...submit,nonce:paused.nonce})).status,429);
assert.equal(submitted,3);
const location=path.dirname(file);
assert.ok(!existsSync(path.join(location,"attempt-11-237")));
assert.equal(service.capped(location,12),false);
assert.equal(service.capped(location,11),true);
assert.equal((await post({...settings,cap:null,balance:undefined})).saved,true);
assert.equal(service.capped(location,11),false);
const snap=await post({action:"overview"});
assert.equal(snap.declines.length,1);
assert.match(snap.declines[0].reason,/bid limit/i);
assert.equal(snap.limits.balance,7);
assert.equal((await post({action:"overview",account:12})).status,409);
const now=Math.ceil(Date.now()/1000)+5;
const baseBid={bidder_id:11,submitdate:now,amount:100,period:4,description:"PRIVATE",paid_amount:30};
const thread={is_read:false,message_unread_count:2,thread:{context:{type:"project",id:401},message:"PRIVATE"}};
const feed=async url=>{
  if(url.includes("/self/"))return {id:11,membership_package:{name:"test",bid_limit:100}};
  if(url.includes("/threads/"))return {threads:[thread,{...thread,is_muted:true},{...thread,thread:{context:{type:"support_session",id:99}}}]};
  if(url.includes("/bids/"))return {bids:[
    {...baseBid,id:1,project_id:401,award_status:"accepted"},
    {...baseBid,id:2,project_id:402,paid_amount:10},
    {...baseBid,id:3,project_id:403,paid_amount:null,retracted:true},
    {...baseBid,id:4,project_id:404,paid_amount:5},
    {...baseBid,id:5,project_id:405,bidder_id:12}
  ]};
  return {projects:[{id:401,title:"First",currency:{code:"USD"}},{id:402,title:"Second",currency:{code:"INR"}},{id:403,title:"Third",currency:{code:"INR"}}]};
};
writeFileSync(path.join(location,"attempt-11-401"),JSON.stringify({pending:true,time:new Date(now*1000).toISOString()}));
const result=await service.overview(location,11,feed);
assert.deepEqual(result.paid,{USD:30,INR:10});
assert.equal(result.bids.length,4);
assert.equal(result.bids.filter(b=>b.won).length,1);
assert.equal(result.bids[2].status,"Withdrawn");
assert.equal(result.missingProjects,1);
assert.equal(result.allowance,100);
assert.equal(result.remaining,3);
assert.equal(result.pending.length,1);
assert.deepEqual(result.unread,[{project:401,count:2}]);
assert.ok(!JSON.stringify(result).includes("PRIVATE"));
const offline=await service.overview(location,12,async()=>{throw Error("offline")});
assert.equal(offline.incomplete,true);
assert.equal(offline.remaining,null);
assert.equal(offline.unread,null);
assert.equal(offline.pending.length+offline.declines.length,0);
// The first account has a submitted proposal. Another account on the
// same project must still be able to recover its own unresolved attempt.
const terms = pipelineModule("batchTerms");
const actions = pipelineModule("review/actions", k => ({
  "./records": records,
  "../batchTerms": terms,
  "../hosted": {hosted: false, workspace: fn => fn({dir: location})},
  "@/lib/localOutreach": {localReview: true},
  "@/lib/access": {currentUser: async () => ({role: "dev", email: "dev@example.org"})},
}[k] ?? require(k)));
const listing = async () => {
  const {drafts, pending} = await actions.listDrafts();
  return {
    drafts: drafts.filter(d => d.id === 235),
    pending: pending.filter(p => p.id === 235).map(p => p.account),
  };
};
project.id = 235;
const second = path.join(location, "attempt-22-235");
const firstFile = path.join(location, "bid-11-235.json");
const secondFile = path.join(location, "bid-22-235.json");
const before = [firstFile, receipt].map(f => readFileSync(f, "utf8"));
const attemptsBefore = submitted;
writeFileSync(second, JSON.stringify({pending:true, title:"Second attempt"}));
assert.deepEqual((await listing()).pending, [22]);
assert.equal((await post({...verify, account:22})).status,409);
assert.equal((await post({...verify, account:11})).found,true);
assert.deepEqual((await listing()).pending, [22]);
connected = 22;
await post(connect);
assert.equal((await post({action:"status"})).account,22);
match = false;
assert.equal((await post({...verify,account:22})).found,false);
failProjectLookup = true;
assert.equal((await post({...verify,account:22})).status,502);
assert.equal((await post({...restore,account:22})).status,502);
assert.deepEqual((await listing()).pending,[22]);
assert.equal((await post(hourly)).status,400);
match = true;
assert.equal((await post({...verify,account:22})).found,true);
failProjectLookup = false;
const snapshot = [secondFile,second].map(f=>readFileSync(f,"utf8"));
assert.equal((await post({...verify,account:22})).found,true);
assert.deepEqual([secondFile,second].map(f=>readFileSync(f,"utf8")),snapshot);
assert.deepEqual([firstFile,receipt].map(f=>readFileSync(f,"utf8")),before);
const resolved = await listing();
assert.deepEqual(resolved.pending,[]);
assert.deepEqual(resolved.drafts.map(d=>[d.account,d.amount,d.stage]).sort(), [[11,280,"Submitted"],[22,350,"Submitted"]]);
assert.equal((await post(hourly)).status,400);
assert.equal(submitted,attemptsBefore);

// Original numeric draft format and legacy pending marker.
writeFileSync(path.join(location,"501.json"),JSON.stringify({id:501,stage:"Submitted"}));
writeFileSync(path.join(location,"attempt-11-501"),JSON.stringify({id:99,time:"2026-12-23T09:00:00Z"}));
writeFileSync(path.join(location,"attempt-22-501"),"Unconfirmed");
const legacy = await actions.listDrafts();
assert.equal(legacy.drafts.find(d=>d.id===501).account,11);
assert.equal(legacy.drafts.find(d=>d.id===501).submittedAt,"2026-12-23T09:00:00Z");
assert.deepEqual(legacy.pending.filter(p=>p.id===501).map(p=>p.account),[22]);
assert.ok(legacy.pending.some(p=>p.id===401&&p.account===11));
// Restore only the unresolved account after the original waiting period.
project.id = 501;
const legacyAttempt = path.join(location, "attempt-22-501");
utimesSync(legacyAttempt, new Date(0), new Date(0));
const legacyBefore = readFileSync(path.join(location,"501.json"),"utf8");
assert.equal((await post({...restore,id:501,account:11})).status,409);
assert.equal((await post({...restore,id:501,account:22})).restored,true);
assert.equal(readFileSync(path.join(location,"501.json"),"utf8"),legacyBefore);
assert.equal(existsSync(legacyAttempt),false);
const afterRestore = await actions.listDrafts();
assert.deepEqual(afterRestore.drafts.filter(d=>d.id===501).map(d=>[d.account,d.stage]).sort(),[[11,"Submitted"],[22,"Draft"]]);
assert.equal((await post({...restore,id:501,account:22})).status,400);
assert.equal(submitted,attemptsBefore);

await post({ action: "disconnect" });
assert.equal((await post({action:"overview"})).status,401);
assert.equal((await post(review)).status, 401);
console.log(
  "Mock connection, access controls, versioning, confirmation and duplicate protection passed"
);
