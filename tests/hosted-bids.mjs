import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import ts from "typescript";
import * as jose from "jose";
const require = createRequire(import.meta.url);
const env = {
  NODE_ENV: "production",
  DEVELOPER_EMAIL: "dev@example.org",
  SUPABASE_SERVICE_ROLE_KEY: crypto.randomUUID(),
};
function load(file, imports = {}) {
  const code = ts.transpileModule(readFileSync("src/" + file + ".ts", "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;
  const out = {};
  new Function("exports", "require", "process", code)(
    out,
    (k) => imports[k] ?? require(k),
    { env }
  );
  return out;
}
const data = new Map();
let publicBucket = false;
const bucket = {
  list: async (folder) => ({
    data: [...data.keys()]
      .filter((k) => k.startsWith(folder + "/"))
      .sort()
      .reverse()
      .slice(0, 1)
      .map((k) => ({ name: k.split("/").at(-1) })),
  }),
  download: async (k) => ({ data: new Blob([data.get(k)]) }),
  upload: async (k, v, opts) => {
    assert.equal(opts.upsert, false);
    if (data.has(k)) return { error: true };
    data.set(k, v);
    return {};
  },
};
const storage = {
  getBucket: async () => ({ data: { public: publicBucket } }),
  from: () => bucket,
};
const base = "app/dashboard/dev/pipeline/";
const host = load(base + "hosted", {
  "server-only": {},
  jose,
  "@/lib/leads": { leadsDb: () => ({ storage }) },
});
const sealed = await host.seal("connection", { token: "private-test-value" });
assert.equal(sealed.includes("private-test-value"), false);
assert.equal(
  (await host.open("connection", sealed)).token,
  "private-test-value"
);
await assert.rejects(host.open("revision/1", sealed));
publicBucket = true;
await assert.rejects(host.workspace(async () => {}));
publicBucket = false;
let sends = 0;
async function attempt({ dir, commit }) {
  writeFileSync(dir + "/attempt-1-2", "private-example", { flag: "wx" });
  await commit();
  sends++;
}
const attempts = await Promise.allSettled([
  host.workspace(attempt),
  host.workspace(attempt),
]);
assert.equal(sends, 1);
assert.equal(attempts.filter((a) => a.status === "fulfilled").length, 1);
assert.equal(data.size, 1);
assert.equal([...data.values()][0].includes("private-example"), false);
await host.workspace(async ({ dir }) =>
  assert.equal(readFileSync(dir + "/attempt-1-2", "utf8"), "private-example")
);
assert.equal(data.size, 1);
const core = load(base + "skillCore", {
  "../../../../../scripts/portfolio-evidence.json": require("../scripts/portfolio-evidence.json"),
});
const sample = {
  name: "Example",
  tags: ["wordpress"],
  stack: "WordPress",
  brief: "Checkout",
  sector: "Retail",
  url: "https://example.org",
};
const skill = {
  agency: "agency",
  individual: "personal",
  author: "Agency",
  byline: "— Abhi Patel",
  projects: [sample],
  stop: [],
  platforms: ["wordpress", "shopify"],
  synonyms: { wordpress: ["wordpress"], shopify: ["shopify"] },
  plans: [],
};
assert.equal(core.candidates("WordPress checkout", skill).length, 1);
assert.equal(core.candidates("Shopify checkout", skill).length, 0);
const originalFetch = globalThis.fetch;
try {
  const visited = [];
  globalThis.fetch = async (u) => {
    visited.push(String(u));
    return new Response("", {
      status: String(u).includes("amextechnology.com/portfolio/") ? 200 : 301,
    });
  };
  const fallback = await core.liveMatches("WordPress Elementor", {
    ...skill,
    projects: [{ ...sample, name: "Wide Eyed Giant" }],
  });
  assert.equal(
    fallback[0].url,
    "https://amextechnology.com/portfolio/wide-eyed-giant"
  );
  assert.equal(visited.length, 2);
} finally {
  globalThis.fetch = originalFetch;
}
let incomplete = false;
const prompts = [];
const hostedDraft = load(base + "hostedDraft", {
  "server-only": {},
  "./skillCore": {
    ...core,
    loadSkill: () => skill,
    liveMatches: async () => [sample],
  },
  ai: {
    ...require("ai"),
    generateText: async (options) => {
      prompts.push(options);
      return {
        finishReason: incomplete ? "length" : "stop",
        output: {
          opening: "Checkout freezes on mobile.",
          firstStep: options.system.startsWith("personal")
            ? "I’ll check the staging site."
            : "We will check the staging site.",
          secondStep: "The next step is a test order.",
          verification: "The payment receipt should show one order.",
          question: "Which gateway is affected?",
        },
      };
    },
  },
}).hostedDraft;
const brief = "WordPress checkout contact user@example.org";
assert.match(await hostedDraft(brief, false), /Portfolio/);
assert.doesNotMatch(await hostedDraft(brief + " no links", false), /https/);
assert.equal(await hostedDraft("position filled", false), "");
assert.match(
  await hostedDraft("WordPress WooCommerce checkout", true),
  /— Abhi Patel/
);
assert.equal(prompts.length, 3);
assert.deepEqual(
  prompts.map((p) => p.system),
  [skill.agency, skill.agency, skill.individual]
);
assert.ok(prompts.every((p) => p.output));
for (const options of prompts) {
  assert.equal(options.maxRetries, 0);
  assert.equal(options.model, "openai/gpt-5-mini");
  assert.doesNotMatch(options.prompt, /user@example|https|Abhi Patel/);
}
console.log(
  "Hosted storage, duplicate prevention and both proposal modes passed"
);
const reasons = [];
const report = message => reasons.push(message);
assert.equal(await hostedDraft("no AI proposals", false, false, false, report), "");
incomplete = true;
assert.equal(await hostedDraft(brief, false, false, false, report), "");
assert.match(reasons[0], /prohibit automated/);
assert.match(reasons[1], /incomplete/);
assert.equal(prompts.length, 4);
let role = "sales";
const upwork = load(base + "upwork/actions", {
  "../hosted": host,
  "./model": load(base + "upwork/model"),
  "@/lib/localOutreach": { localReview: false },
  "@/lib/access": { currentUser: async () => ({ role }) },
});
const example = {
  title: "Sample",
  id: "",
  version: 0,
  url: "https://www.upwork.com/jobs/~012345",
  brief: "Private sample listing",
  notes: "private test note",
  letter: "",
};
await assert.rejects(upwork.drafts());
await assert.rejects(upwork.save(example));
role = "dev";
assert.deepEqual(await upwork.drafts(), []);
const saved = (await upwork.save(example)).rows[0];
assert.deepEqual(await upwork.drafts(), [saved]);
assert.ok((await upwork.save(example)).error);
assert.equal(
  (await upwork.save({ ...saved, letter: "Draft" })).rows[0].version,
  2
);
await assert.rejects(upwork.save(saved));
assert.ok([...data.values()].every((v) => !v.includes(example.notes)));
console.log(
  "Upwork authorization, draft storage, isolation and stale edits passed"
);

// Exercise the deployed route with one synthetic cookie, in-memory storage,
// and a fake Freelancer transport. No external calls are possible.
const posted = [];
let collision = false;
let failSave = false;
const normalUpload = bucket.upload;
bucket.upload = async (key, value, opts) => {
  if (failSave) return {error:{statusCode:"503"}};
  if (data.has(key)) return { error: {statusCode: "409"} };
  return normalUpload(key, value, opts);
};
const routeCode = ts.transpileModule(
  readFileSync("src/" + base + "freelancer/route.ts", "utf8"),
  {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}
).outputText;
const route = {};
const modules = {
  "../hosted":host,
  "../review/records":load(base+"review/records"),
  "../insights/service":load(base+"insights/service",{"../review/daily":load(base+"review/daily")}),
  "@/lib/access":{currentUser:async()=>({role:"dev"})},
  "@/lib/localOutreach":{localReview:false},
};
async function fakeApi(url, init) {
  const reply = result => Response.json({status:"success",result});
  if(url.endsWith("/self/"))return reply({id:11,username:"demo"});
  if(url.includes("/bids/?"))return reply({bids:[]});
  if(init.method==="POST"){
    const bid=JSON.parse(init.body);
    posted.push(bid.project_id);
    // Insert a concurrent revision between reservation and receipt.
    await host.workspace(async ({dir})=>{
      const file=collision ? "attempt-11-"+bid.project_id : "other-"+bid.project_id;
      writeFileSync(dir+"/"+file,JSON.stringify({id:99}));
    });
    return reply({...bid,id:bid.project_id+100});
  }
  const id=Number(url.match(/projects\/(\d+)\//)?.[1]);
  return reply({id,type:"fixed",title:"Test",status:"active",currency:{code:"USD"},budget:{minimum:10,maximum:50}});
}
new Function("exports","require","fetch",routeCode)(route,k=>modules[k]??require(k),fakeApi);
let cookie="";
async function post(input) {
  const res=await route.POST({
    headers:new Headers({host:"amextechnology.com",origin:"https://amextechnology.com","content-type":"application/json"}),
    cookies:{get:()=>({value:cookie})},json:async()=>input
  });
  cookie=res.cookies.get("__Secure-amex-freelancer")?.value??cookie;
  return {status:res.status,...await res.json()};
}
const review = id => post({action:"review",id,reviewProject:id,account:11,amount:10,period:2,fresh:true,description:"An offline sample proposal. ".repeat(6)});
const send = (id,r) => post({action:"submit",reviewProject:id,nonce:r.nonce,confirm:true});
assert.equal((await post({action:"connect",token:"mock"})).name,"demo");
const [one,two]=await Promise.all([review(71),review(72)]);
assert.ok(one.nonce && two.nonce);
const results=await Promise.all([send(71,one),send(72,two)]);
assert.deepEqual(results.map(r=>r.success),[true,true]);
assert.deepEqual(posted.slice().sort(),[71,72]);
await host.workspace(async({dir})=>{
  for(const id of [71,72]){
    assert.equal(JSON.parse(readFileSync(dir+"/attempt-11-"+id)).id,id+100);
    assert.equal(JSON.parse(readFileSync(dir+"/other-"+id)).id,99);
  }
});
await send(71,one);
assert.equal(posted.length,2);
const three=await review(73);
failSave=true;
assert.match((await send(73,three)).error,/No bid was sent/);
assert.equal(posted.length,2);
failSave=false;
collision=true;
assert.match((await send(73,three)).error,/uncertain/);
await send(73,three);
assert.deepEqual(posted.filter(x=>x===73),[73]);
await host.workspace(async({dir})=>assert.equal(JSON.parse(readFileSync(dir+"/attempt-11-73")).id,99));
collision=false;
const four=await review(74);
const five=await review(75);
assert.equal((await post({action:"limits",account:11,cap:4,balance:10})).saved,true);
await Promise.all([send(74,four),send(75,five)]);
assert.equal(posted.length,4);
console.log("Hosted overlapping projects, receipt merge, reservation failure, duplicate protection and cap passed");
