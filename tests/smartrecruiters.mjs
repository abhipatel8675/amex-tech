import assert from "node:assert/strict";
import {smartRecruiters,fetchJobBoards} from "../src/lib/prospects/sources.ts";
const base={company:{identifier:"Blend360",name:"Blend360"},name:"Creative Designer",releasedDate:new Date(Date.now()-60000).toISOString(),typeOfEmployment:{id:"contract",label:"Contract"}};
const requested=[];
globalThis.fetch=async url=>{
 if(!url.includes("/Blend360/"))throw Error("Unavailable");
 if(url.includes("?"))return Response.json({content:[{}, {name:"Federal web developer"}, {typeOfEmployment:{id:"permanent"}},{releasedDate:"2020-01-01"},{},{},{}].map((p,i)=>({...base,...p,id:String(i+1)}))});
 const id=url.split("/").pop();requested.push(id);
 return Response.json({...base,id,postingUrl:id==="5"?"https://example.com/Blend360/5":"https://jobs.smartrecruiters.com/Blend360/"+id+"-designer",jobAd:{sections:{jobDescription:{text:id==="6"?"Public sector contract":id==="7"?"":"Design a store."}}}});
};
const rows=await smartRecruiters();
assert.deepEqual(requested,["1","5","6","7"]);
assert.deepEqual(rows.map(r=>r.url),["https://jobs.smartrecruiters.com/Blend360/1-designer"]);
assert.deepEqual(await fetchJobBoards(),rows);
console.log("SmartRecruiters contract filters passed");
