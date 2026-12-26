import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import ts from "typescript";

// Offline hook harness. All submissions below are synthetic callbacks.
const api = {};
const state = [];
let index = 0;
const react = {
  useRef: current => state[index++] ??= {current},
  useCallback: f => f,
  useLayoutEffect: () => {},
  useState(value) {
    const i = index++;
    if (!(i in state)) state[i] = value;
    return [state[i], next => {state[i] = typeof next === "function" ? next(state[i]) : next;}];
  }
};
const jsx = (type, props) => ({type, props});
const source = readFileSync("src/app/dashboard/dev/pipeline/BidQueue.tsx","utf8");
const compiled = ts.transpileModule(source, {compilerOptions:{
  target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX
}}).outputText;
new Function("exports","require","document",compiled)(api, key =>
  key === "react" ? react : {jsx,jsxs:jsx}, {querySelector:()=>null});
function render(scope="A"){
  index=0;
  return api.useBidQueue(scope);
}
function click(label,approved=false){
  const node=render().toolbar([3,1,2,2,4],approved).props.children.find(
    n => n?.type==="button" && n.props.children===label);
  assert.ok(node && !node.props.disabled,label);
  return node.props.onClick();
}
const calls=[];
let fail=0, hold;
function register(id){
  return render().row(id).register({id,title:"Example "+id,terms:"10 USD",async send(){
    calls.push(id);
    if (hold) await hold;
    return id!==fail;
  }});
}
register(1);
const remove=register(2);
register(3);
click("Select all eligible");
assert.equal(render().row(4).checked,false);
const blocked=render().toolbar([3,1,2,2,4],false).props.children.find(n=>n?.props?.children==="Apply All (3)");
assert.equal(blocked.props.disabled,true);
await blocked.props.onClick();
assert.deepEqual(calls,[]);
render().row(1).toggle();
render().row(2).toggle();
await click("Apply All (1)");
render().row(1).toggle();
render().row(2).toggle();
assert.deepEqual(calls,[3]);
assert.equal(render().row(1).checked,true);
let release;
hold=new Promise(resolve=>{release=resolve;});
const button=render().toolbar([1,2],true).props.children.find(n=>n?.props?.children==="Apply All (2)");
const running=button.props.onClick();
await button.props.onClick();
assert.deepEqual(calls,[3,1]);
remove();
register(2);
release();
await running;
assert.deepEqual(calls,[3,1]);
hold=null;
click("Select all eligible");
fail=1;
await click("Apply All (3)",true);
assert.deepEqual(calls,[3,1,3,1]);
assert.equal(render().row(2).checked,true);
fail=0;
await click("Apply All (2)",true);
assert.deepEqual(calls,[3,1,3,1,1,2]);
click("Select all eligible");
calls.length=0;
await click("Apply All (3)",true);
assert.deepEqual(calls,[3,1,2]);
click("Select all eligible");
render("B");
assert.equal(render("B").row(1).checked,false);
console.log("Freelancer queue selection, ordering, locking, stale rows and failure checks passed");
