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
function setup(direct, feed = "hacker-news", rows = jobs) {
  const state = [], written = [], sent = [], api = {};
  let i = 0;
  const jsx = (type, props) => ({ type, props });
  const modules = {
    react: {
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
    "../wordpress/actions": {sendPost: async (...args) => {sent.push(args);return "Sent";}},
    "./sender": sender,
    "./writer": {writeEmail: async (text) => {written.push(text); return "Sample ".repeat(20);}},
    "./feed.module.css": {default:{}}
  };
  new Function("exports","require",code)(api,k=>modules[k]);
  function find(label) {
    i=0;
    const tree=api.default({jobs:rows,direct,feed});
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
  await offline.find("Apply all (2)").onClick();
  assert.equal(offline.written.length,2);
  assert.equal(offline.find("Confirm and send (2)").disabled,true);
  assert.equal(offline.sent.length,0);
  const batch=setup(true,feed);
  batch.find("Select Test 1").onChange({target:{checked:true}});
  batch.find("textarea").onChange({target:{value:"Manual draft ".repeat(12)}});
  await batch.find("Apply all (2)").onClick();
  assert.deepEqual(batch.written,["Test 2\nExample"]);
  assert.equal(batch.sent.length,0);
  await batch.find("Confirm and send (2)").onClick();
  assert.equal(batch.sent.length,2);
  assert.deepEqual(batch.sent.map(args=>args[0]),[feed,feed]);
  assert.match(batch.sent[0][5],/^Manual draft/);
  assert.equal(batch.find("Apply all (0)").disabled,true);
  const duplicate=setup(true,feed,[jobs[0],{...jobs[1],to:jobs[0].to}]);
  duplicate.find("input").onChange({target:{checked:true}});
  await duplicate.find("Apply all (2)").onClick();
  assert.equal(duplicate.written.length,0);
  assert.equal(duplicate.sent.length,0);
  console.log(feed + " Apply all checks passed with synthetic email");
}
