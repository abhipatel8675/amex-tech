import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const calls = [];
const env = { NVIDIA_API_KEY: "fixture", NVIDIA_MODEL: "missing", NVIDIA_FALLBACK_MODEL: "backup" };
let fallbackStatus=200;
let reply = {is_buyer:true,score:8};
function load(name, deps) {
  const code = ts.transpileModule(readFileSync("src/lib/prospects/"+name+".ts","utf8"), {
    compilerOptions: {module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
  }).outputText;
  const exports = {};
  new Function("exports","require","process","fetch",code)(
    exports, key => deps[key] || {}, {env}, async (_, options) => {
      const {model} = JSON.parse(options.body);
      calls.push(model);
      if(model === "missing") return new Response(null,{status:404});
      if(fallbackStatus!==200) return new Response(null,{status:fallbackStatus});
      return Response.json({choices:[{message:{content:JSON.stringify(reply)}}]});
    }
  );
  return exports;
}
const ai = load("ai",{"./intent":{analyzeRequest:()=>({blocked:true})}});
const engine = load("engine",{"./ai":ai});
const post = {id:1,platform:"linkedin",origin:"auto",status:"pending_ai",ai_attempts:2,ai:{}};
let reads = 0;
const db = {from:()=>({
  select(){return this},eq(){return this},or(){return this},order(){return this},
  limit(){
    assert.ok(++reads < 6, "Must stop after configuration failure");
    return {data: post.status==="pending_ai" ? [post] : []};
  },
  update(values){Object.assign(post,values);return this}
})};
const run = () => {
  reads = 0;
  return engine.classifyPending(db,{projects:[]},Date.now()+30000);
};
env.NVIDIA_FALLBACK_MODEL = "";
assert.equal(await run(),0);
assert.equal(post.status,"pending_ai");
assert.equal(post.ai_attempts,2);
assert.match(post.ai.error,/404/);
assert.deepEqual(calls,["missing"]);
env.NVIDIA_FALLBACK_MODEL = "backup";
fallbackStatus=503;
assert.equal(await run(),0);
assert.equal(post.status,"pending_ai","A broken backup model must not reject the buyer");
assert.equal(post.ai_attempts,2);
fallbackStatus=200;
assert.equal(await run(),1);
assert.deepEqual(calls,["missing","missing","backup","missing","backup"]);
assert.equal(post.status,"new");
assert.equal(post.ai.error,undefined);
Object.assign(post,{status:"pending_ai",ai_attempts:0});
reply = {is_buyer:false};
assert.equal(await run(),1);
assert.equal(post.status,"filtered");
reply = {score:10};
Object.assign(post,{status:"pending_ai",ai_attempts:0});
assert.equal(await run(),0);
assert.equal(post.status,"pending_ai");
assert.equal(post.ai_attempts,0);
assert.match(post.ai.error,/Backup screening failed/);
