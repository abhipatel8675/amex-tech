import assert from "node:assert/strict";
import {invitation,voiceFor,emailBody,validMessage,definiteFailure} from "../src/lib/prospects/buyerMail.ts";
import {pitch} from "../src/lib/prospects/proposal.ts";
const recipient="hello@studio.test";
const text="Looking for a web designer. Email me at "+recipient+".";
assert.equal(invitation(text),recipient);
assert.equal(invitation("Apply: Send your resume or LinkedIn profile and GitHub/portfolio (if available) to "+recipient+".https://studio.test"),recipient);
assert.equal(invitation("Email me at "+recipient+".https"),undefined);
assert.equal(invitation("Email me at "+recipient+".https://studio.test or send to other@studio.test"),undefined);
assert.equal(invitation("Send your portfolio to:\n"+recipient),recipient);
for (const s of ["@buyer",recipient,"DM only. "+text,text+" Contact a@b.test", "Contact support@studio.test","No emails. "+text,"Do not send to "+recipient,"Applications closed. "+text])assert.equal(invitation(s),undefined,s);
assert.equal(voiceFor("no agencies","Agency"),"individual");
assert.equal(voiceFor("agencies only"),"company");
assert.equal(voiceFor("freelance","Both"),undefined);
const example=pitch("custom CRM for business operations",[{slug:"wavv-ghl-integration",title:"CRM",shortDesc:"",category:"",tags:[]}]);
assert.match(example.body,/Abhi Patel from Amex Technology/);
for(const draft of [example.body,example.body.replace("Abhi Patel from","with")]){
 const c=emailBody(draft,"company"), i=emailBody(draft,"individual");
 assert.equal(c.match(/from Amex Technology/g).length,1);
 assert.match(c,/\/portfolio\//);
 assert.doesNotMatch(i,/amex|portfolio/i);
 assert.match(i,/owner, next task/);
 assert.ok(validMessage("CRM",i,"individual"));
 assert.ok(!validMessage("CRM",c,"individual"));
}
assert.ok(!validMessage("Hello\nBcc: injected","a long enough text","company"));
assert.ok(definiteFailure({responseCode:550}));
assert.ok(!definiteFailure({code:"ETIMEDOUT"}));
console.log("Buyer reply checks passed");

// Exercise the real server action with an in-memory conditional update and no network.
import ts from "typescript";
import {readFileSync} from "node:fs";
import * as identity from "../src/lib/prospects/opportunityIdentity.ts";
import * as mail from "../src/lib/prospects/buyerMail.ts";
const source=readFileSync("src/app/dashboard/prospecting/actions.ts","utf8");
const js=ts.transpile(source,{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true});
let calls=0, outcome="ok";
const fresh=()=>({id:"test",body:text,updated_at:"1",status:"new",buyer_email:null,sent_at:null});
let row=fresh();
const db={from(){
 let changes,filters=[],multiple=false;
 const query={
   eq(k,v){filters.push(()=>row[k]===v||(k==="buyer_email->>token"&&row.buyer_email?.token===v));return query},
   neq(k,v){filters.push(()=>row[k]!==v);return query},ilike(){return query},limit(){multiple=true;return query},is(k,v){return query.eq(k,v)}, select(){return query},update(v){changes=v;return query},
   single(){if(!filters.every(f=>f()))return {data:null};if(changes)Object.assign(row,changes);return {data:{...row}}},
   maybeSingle(){return query.single()},then(resolve){resolve(multiple?{data:filters.every(f=>f())?[{...row}]:[],error:null}:query.single())}
 };return query;
}};
const mock={currentUser:async()=>({email:"team@test.invalid",role:"sales"}),leadsDb:()=>db,analyzeRequest:()=>({blocked:false}),audienceFor:()=>"Agency",loadSettings:async()=>({dailyCaps:{},followUpDays:2}),pacificDay:()=>"today",...mail,...identity,
createTransport:({auth})=>({async sendMail(options){assert.equal(auth.user,"abhi@amextech.org");assert.equal(options.from.address,mail.mailbox);calls++;assert.equal(options.to.address,recipient);if(outcome!=="ok")throw {code:outcome};return {accepted:[recipient]}}})};
const actions={};
const env={ZOHO_USER:"other@studio.test",ZOHO_APP_PASSWORD:"fixture"};
new Function("exports","require","process",js)(actions,()=>mock,{env});
const send=(to=recipient,mode="company")=>actions.sendBuyerEmail("test","1",to,mode,"Design","This is a simulated reply.");
assert.ok((await send()).error);
env.ZOHO_USER="Abhi@Amextech.org ";
assert.ok((await send("else@studio.test")).error);
assert.ok((await send(recipient,"individual")).error);
assert.equal(calls,0);
const results=await Promise.all([send(),send()]);
assert.equal(calls,1);
assert.equal(results.filter(r=>r.error).length,1);
assert.equal(row.status,"sent");
assert.equal(row.buyer_email.state,"accepted");
row=fresh();outcome="EAUTH";
assert.ok((await send()).error);
assert.equal(row.buyer_email,null);
outcome="ETIMEDOUT";
assert.ok((await send()).error);
assert.ok((await send()).error);
assert.equal(calls,3);
assert.equal(row.status,"new");
console.log("Simulated concurrent send, rejection, timeout and retry checks passed");
await assert.rejects(actions.testOwnerMailbox(),/Unauthorized/);
let ownerCalls=0;
const ownerMock={...mock,currentUser:async()=>({email:"owner@studio.test",role:"dev"}),createTransport:()=>({async sendMail(m){
 ownerCalls++;assert.equal(m.to.address,"owner@studio.test");assert.equal(m.from.address,mail.mailbox);
 assert.ok(!m.text.includes(recipient));return {accepted:[m.to.address]};
}})};
const ownerActions={};
new Function("exports","require","process",js)(ownerActions,()=>ownerMock,{env});
assert.match(await ownerActions.testOwnerMailbox(recipient),/Zoho accepted/);
assert.equal(ownerCalls,1);
