import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import ts from "typescript";
import * as daily from "../src/app/dashboard/dev/pipeline/review/daily.ts";

// Run handlers with in-memory hooks, no timers, storage, authentication or network.
function mount(file, props, request) {
  const code = ts.transpileModule(readFileSync("src/app/dashboard/dev/pipeline/"+file+".tsx","utf8"), {
    compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}
  }).outputText;
  const jsx = (type,props) => ({type,props});
  let i;
  const state = [], api = {};
  const deps = {
    react:{
      useState(initial) {
        const slot=i++;
        if (!(slot in state)) state[slot]=initial;
        return [state[slot],value=>{state[slot]=typeof value==="function" ? value(state[slot]) : value}];
      },
      useRef: current=>state[i++]??={current},
      useCallback: fn=>fn,
      useEffect: ()=>{}
    },
    "react/jsx-runtime":{jsx,jsxs:jsx},
    "next/navigation":{useRouter:()=>({refresh(){}})},
    "../Bid":{request,useFreelancerIdentity:()=>({name:"fixture",account:11})},
    "./daily":daily
  };
  new Function("exports","require",code)(api,key=>deps[key]??{});
  function flatten(node) {
    if(Array.isArray(node)) return node.flatMap(flatten);
    return node?.props ? [node,...flatten(node.props.children)] : [node];
  }
  return ()=>{i=0;return flatten(api.default(props))};
}
const drafts = Array.from({length:21},(_,id)=>({id,version:1,title:"Project "+id,stage:"Draft",description:"",budget:""}));
const list=mount("review/ReviewList",{today:"2026-12-28",drafts,pending:[],owner:true});
const ids=()=>list().filter(n=>n?.props?.draft).map(n=>n.props.draft.id);
const next=()=>list().find(n=>n?.props?.children==="Next").props;
assert.deepEqual(ids(),drafts.slice(0,10).map(d=>d.id));
const root=list().find(n=>n?.type==="main").props.ref;
root.current={querySelector: selector=>selector.includes("data-working")};
next().onClick();
assert.equal(ids()[0],0);
root.current={querySelector: selector=>selector.includes("data-unsaved")};
globalThis.window={confirm:()=>false};
next().onClick();
assert.equal(ids()[0],0);
delete globalThis.window;
root.current=null;
list().find(n=>n?.props?.draft).props.onSaved({...drafts[0],version:2,period:9});
next().onClick();
assert.equal(ids()[0],10);
list().find(n=>n?.props?.children==="Previous").props.onClick();
assert.equal(list().find(n=>n?.props?.draft).props.draft.period,9);
drafts[0]={...drafts[0],version:3,period:12};
assert.equal(list().find(n=>n?.props?.draft).props.draft.period,12);
next().onClick();
next().onClick();
assert.deepEqual(ids(),[20]);
assert.ok(next().disabled);
list().find(n=>n?.props?.type==="search").props.onChange({target:{value:"Project 1"}});
assert.equal(ids()[0],1);

const calls=[];
const sync=mount("insights/Insights",{projects:[],partial:false},async input=>{
  calls.push(input);
  if(input.action==="verify") return {found:true};
  return {id:11,checked:Date.now(),bids:[],pending:calls.length===1?[{project:42}]:[],
    limits:{cap:null,balance:null},unread:[],declines:[],paid:{},today:0};
});
await sync().find(n=>n?.type==="button" && String(n.props.children).includes("Sync now")).props.onClick();
assert.deepEqual(calls,[{action:"overview"},{action:"verify",account:11,id:42},{action:"overview",account:11}]);
assert.ok(sync().includes("0 recent bids · 1 checked · 1 confirmed · 0 unresolved"));
