import assert from "node:assert/strict";
import {additionalJobs} from "../src/lib/prospects/sources.ts";
const stamp=Date.now()-4*86400000;
const base={title:"Web Developer",company_name:"Studio",created_at:stamp/1000,url:"https://www.arbeitnow.com/jobs/studio",job_types:["contract"]};
globalThis.fetch=async url=>{
 if(url.includes("arbeitnow"))return Response.json({data:[base,{...base,job_types:["Indefinite contract"]},{...base,description:"Federal government project"},{...base,url:"https://fake.arbeitnow.com/jobs/x"}]});
 if(url.includes("remotejobs"))return Response.json({data:[{title:"UX Designer",company:{name:"Acme"},posted_at:new Date(stamp).toISOString(),type:"Contract",apply_url:"https://remotejobs.org/remote-jobs/studio"}]});
 if(url.includes("1000heads"))return Response.json({name:"1000heads",jobs:[{title:"Graphic Designer",employment_type:"Freelance",url:"https://apply.workable.com/j/123",published_on:"2026-01-01"}]});
 throw Error("offline");
};
const posts=await additionalJobs();
assert.deepEqual(posts.map(p=>p.community),["Arbeitnow · Studio","RemoteJobs.org · Acme","Workable · 1000heads"]);
assert.equal(Date.parse(posts[1].posted_at),stamp);
console.log("New feed attribution, dates and exclusions passed");
