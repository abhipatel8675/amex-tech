import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import * as sender from "../src/app/dashboard/dev/pipeline/email-feed/sender.ts";

const code = ts.transpileModule(
  readFileSync("src/app/dashboard/dev/pipeline/email-feed/Composer.tsx", "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX } }
).outputText;
const jobs = [1,2,3].map(i => ({
  title: "Test " + i, url: "test-" + i, version: "1", brief: "Example",
  to: i + "@example.org", status: i === 3 ? "Check sent mail" : ""
}));
function setup(direct, feed = "hacker-news", rows = jobs, outcome = 'Sent', generated = 'Sample '.repeat(20), records = []) {
  const state = [], written = [], sent = [], api = {};
  let i = 0;
  const jsx = (type, props) => ({ type, props });
  const browser = new Map();
  const storage = { getItem:k=>browser.get(k), setItem:(k,v)=>browser.set(k,v), removeItem:k=>browser.delete(k) };
  const modules = {
    react: {
      useSyncExternalStore: (_,read) => read(),
      useRef: current => state[i++] ??= { current },
      useState: initial => {
        const slot = i++;
        if (!(slot in state)) state[slot] = initial;
        return [state[slot], next => {
          state[slot] = typeof next === "function" ? next(state[slot]) : next;
        }];
      }
    },
    "react/jsx-runtime": {jsx, jsxs:jsx},
    "../wordpress/listing": {applicationChecks: () => [], mailbox:"test@example.org"},
    "../wordpress/actions": {sendPost: async (...args) => {sent.push(args);return typeof outcome==="function" ? outcome(args[1]) : outcome;}},
    "./sender": sender,
    "./ApplicationHistory": {default:"history-card"},
    "./writer": {writeEmail: async (text) => {written.push(text); return typeof generated==="function" ? generated(text) : generated;}},
    "./feed.module.css": {default:{}}
  };
  new Function("exports","require","localStorage","window",code)(api,k=>modules[k],storage,new EventTarget());
  function find(label) {
    i=0;
    const tree=api.default({jobs:rows,direct,feed,records});
    function search(x) {
      if(Array.isArray(x)) return x.map(search).find(Boolean);
      if(!x?.props) return;
      const p=x.props;
      if(p["aria-label"]===label || x.type===label ||
        (x.type==="button" && [p.children].flat().join("")===label)) return p;
      return search(p.children);
    }
    return search(tree);
  }
  return {find,written,sent};
}
for (const feed of ["hacker-news", "bluesky"]) {
  const offline=setup(false,feed);
  const apply="Apply and Send All (2)";
  assert.equal(offline.find(apply).disabled,true);
  await offline.find(apply).onClick();
  assert.equal(offline.written.length,0);
  assert.equal(offline.sent.length,0);
  const one="Apply and Send to 1@example.org";
  offline.find("textarea").onChange({target:{value:"Personal draft ".repeat(12)}});
  assert.equal(offline.find(one).disabled,true);
  await offline.find(one).onClick();
  assert.equal(offline.sent.length,0);
  const individual=setup(true,feed);
  assert.equal(individual.find(one).disabled,false);
  const fresh=setup(true,feed);
  const generateAndSend=fresh.find(one);
  await Promise.all([generateAndSend.onClick(),generateAndSend.onClick()]);
  assert.deepEqual(fresh.written,["Test 1\nExample"]);
  assert.deepEqual(fresh.sent.map(args=>args[3]),["1@example.org"]);
  assert.match(fresh.sent[0][5],/^Sample /);
  assert.ok(fresh.find("Sent (1)"));
  const failed=setup(true,feed,jobs,"Sent", "");
  await failed.find(one).onClick();
  assert.equal(failed.sent.length,0);
  assert.ok(failed.find("Sent (0)"));
  individual.find("Select Test 2").onChange({target:{checked:true}});
  individual.find("textarea").onChange({target:{value:"Personal draft ".repeat(12)}});
  const sendOne=individual.find(one);
  assert.equal(sendOne.disabled,false);
  await Promise.all([sendOne.onClick(),sendOne.onClick()]);
  assert.deepEqual(individual.sent.map(args=>args[3]),["1@example.org"]);
  assert.match(individual.sent[0][5],/^Personal draft/);
  assert.equal(individual.written.length,0);
  assert.ok(individual.find("Sent (1)"));
  assert.ok(!individual.find(one));
  assert.ok(individual.find("Select Test 2").checked);
  const batch=setup(true,feed);
  batch.find("textarea").onChange({target:{value:"Manual draft ".repeat(12)}});
  const action=batch.find(apply);
  await Promise.all([action.onClick(), action.onClick()]);
  assert.deepEqual(batch.written,["Test 2\nExample"]);
  assert.equal(batch.sent.length,2);
  assert.deepEqual(batch.sent.map(args=>args[0]),[feed,feed]);
  assert.match(batch.sent[0][5],/^Manual draft/);
  assert.equal(batch.find("Apply and Send All (0)").disabled,true);
  assert.equal(batch.find("Sent (2)")["aria-pressed"],true);
  const existing = jobs.slice(0,2).map(job => ({
    url:job.url, sent:true, time:"2026-12-26T12:00:00Z"
  }));
  const restored=setup(true,feed,jobs.slice(0,2),"Sent","",existing);
  assert.equal(restored.find("Sent (2)")["aria-pressed"],true);
  assert.ok(restored.find("Open (0)"));
  assert.equal(restored.find("history-card").item.url,existing[0].url);
  assert.equal(restored.find("Apply and Send All (0)").disabled,true);
  assert.equal(restored.sent.length,0);
  const expired=setup(false,feed,[],"Sent","",existing);
  assert.equal(expired.find("Sent (2)")["aria-pressed"],true);
  assert.ok(!batch.find("Select Test 1"));
  const selected=setup(true,feed);
  selected.find("Select Test 2").onChange({target:{checked:true}});
  await selected.find("Apply and Send Selected (1)").onClick();
  assert.deepEqual(selected.sent.map(args=>args[1]),["test-2"]);
  const uncertain=setup(true,feed,jobs,"Check sent mail");
  await uncertain.find(apply).onClick();
  assert.equal(uncertain.sent.length,1);
  assert.ok(uncertain.find("Unconfirmed (1)"));
  assert.ok(uncertain.find("Sent (0)"));
  const review=setup(true,feed);
  review.find("Select Test 1").onChange({target:{checked:true}});
  await review.find("Review batch (1)").onClick();
  assert.equal(review.sent.length,0);
  review.find("Confirm and send (1)").onClick();
  assert.equal(review.sent.length,1);
  const invalid=setup(true,feed);
  invalid.find("textarea").onChange({target:{value:"Too short"}});
  await invalid.find(apply).onClick();
  assert.deepEqual(invalid.sent.map(a=>a[1]),["test-2"]);
  assert.ok(invalid.find("Select Test 1"));
  const many=Array.from({length:13},(_,i)=>({...jobs[0],title:"Job "+i,url:"job-"+i,to:i+"@example.org"}));
  const mixed=setup(true,feed,many,"Sent",text=>{
    if(text.startsWith("Job 6\n")) throw Error("draft failed");
    return "Good draft ".repeat(12);
  });
  await mixed.find("Apply and Send All (13)").onClick();
  assert.deepEqual(mixed.sent.map(a=>a[1]),many.filter((_,i)=>i!==6).map(j=>j.url));
  assert.equal(mixed.find("Sent (12)")["aria-pressed"], true);
  mixed.find("Open (1)").onClick();
  mixed.find("Remove Job 6").onClick();
  assert.ok(mixed.find("Open (0)"));
  mixed.find("Removed (1)").onClick();
  mixed.find("Restore Job 6").onClick();
  assert.ok(mixed.find("Open (1)"));
  const hidden=setup(true,feed);
  hidden.find("Remove Test 1").onClick();
  await hidden.find("Apply and Send All (1)").onClick();
  assert.deepEqual(hidden.sent.map(a=>a[1]),["test-2"]);
  const empty=setup(true,feed,jobs,"Sent","");
  await empty.find(apply).onClick();
  assert.equal(empty.sent.length,0);
  assert.ok(empty.find("Open (2)"));
  const changed=setup(true,feed,jobs,url=>url==="test-1"?"Listing changed. Refresh before applying.":"Sent");
  await changed.find(apply).onClick();
  assert.ok(changed.find("Sent (1)"));
  assert.ok(changed.find("Select Test 1"));
  const duplicate=setup(true,feed,[jobs[0],{...jobs[1],to:jobs[0].to}]);
  duplicate.find("input").onChange({target:{checked:true}});
  await duplicate.find(apply).onClick();
  assert.equal(duplicate.written.length,0);
  assert.equal(duplicate.sent.length,0);
  console.log(feed + " Apply all checks passed with synthetic email");
}
