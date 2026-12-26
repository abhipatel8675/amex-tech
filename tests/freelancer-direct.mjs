import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

// Run the row click handler with isolated React hooks and no network or AI calls.
const compile = (file) => ts.transpileModule(
  readFileSync("src/app/dashboard/dev/pipeline/" + file, "utf8"),
  { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }
).outputText;
const terms = {};
new Function("exports", compile("batchTerms.ts"))(terms);
const component = new Function("exports","require","fetch",compile("Bid.tsx"));
const proposal = "A synthetic proposal for the test project. ".repeat(4).trim();
const jsx = (type, props) => ({type,props});
async function run({hourly=false, days=2, wrong=false, draft, direct="new", account=11, lost=false, draftFailed=false}={}) {
  const calls = [], api = {};
  let receipt = 0, review, index = 0;
  const state = [];
  const hooks = {
    useEffect: fn => fn(),
    useRef: current => state[index++] ??= {current},
    useState: initial => {
      const i = index++;
      if (!(i in state)) state[i] = initial;
      return [state[i],value=>{state[i]=value}];
    }
  };
  component(api, key => ({
    "react/jsx-runtime": {jsx,jsxs:jsx}, react:hooks, "./batchTerms":terms,
    "./compose":{composeFreelancer:async()=>({text:draftFailed?"":proposal,reason:"Incomplete draft."})}, "next/navigation":{useRouter:()=>({refresh(){}})}
  })[key] || {}, async (_,init)=>{
    const input=JSON.parse(init.body);
    calls.push(input.action);
    if(input.action==="compare") return Response.json({count:5, currency:"USD", days});
    if(input.action==="review"){
      review=input;
      return Response.json({name:"demo",nonce:"once",hourly,currency:"USD",
        bid:{...input,project_id:7,bidder_id:wrong?99:11}});
    }
    if(lost) throw Error("Connection lost");
    return Response.json({success:true});
  });
  const render=()=>{
    index=0;
    return api.Bid({id:7,account,name:"demo",direct,draft,title:"Demo",brief:"Demo",
      budget:"10–25 USD"+(hourly?" / hour":""),onSuccess:()=>receipt++});
  };
  const find = element => {
    if(Array.isArray(element)) return element.map(find).find(Boolean);
    if(!element?.props || element.type==="dialog") return;
    if(element.props["aria-label"]==="Apply directly to Demo") return element.props;
    return find(element.props.children);
  };
  const button=find(render());
  button?.onClick();
  button?.onClick();
  await new Promise(resolve=>setImmediate(resolve));
  return {calls,receipt,review,available:!!find(render())};
}
for(const hourly of [true,false]){
  const r=await run({hourly});
  assert.deepEqual(r.calls,["compare","review","submit"]);
  assert.equal(r.receipt,1);
  assert.equal(r.review.amount,10);
  assert.equal(r.review.period,2);
  assert.equal(r.review.hourly,hourly);
  assert.equal(r.review.fresh,true);
  assert.equal(r.available,false);
}
assert.deepEqual((await run({draftFailed:true})).calls,["compare"]);
assert.deepEqual((await run({days:0})).calls,["compare"]);
assert.deepEqual((await run({wrong:true})).calls,["compare","review"]);
assert.deepEqual((await run({direct:"saved"})).calls,[]);
assert.deepEqual((await run({account:null})).calls,[]);
assert.equal((await run({lost:true})).available,false);
const saved=await run({direct:"saved",draft:{version:8,amount:20,period:4,description:proposal}});
assert.deepEqual(saved.calls,["review","submit"]);
assert.equal(saved.review.version,8);
assert.equal(saved.review.amount,20);
assert.equal(saved.review.period,4);
console.log("Freelancer direct row click checks passed");
