import assert from "node:assert/strict";
import {fetchEmployerBoards} from "../src/lib/prospects/sources.ts";
const original=globalThis.fetch;
const now=Date.now()-30000;
try{
 globalThis.fetch=async url=>{
   if(url.includes("ashbyhq"))return Response.json({jobs:[true,false].map(isListed=>({isListed,title:"Social Media Designer",employmentType:"Contract",publishedAt:now,jobUrl:"https://jobs.ashbyhq.com/replit/123"}))});
   if(url.includes("netomi"))return Response.json(["Full-time","Contract"].map(commitment=>({categories:{commitment},text:"Frontend Developer",hostedUrl:"https://jobs.lever.co/netomi/abc",createdAt:now})));
   if(url.includes("/dept/")){
     const job={title:"Freelance Visual Designer",first_published:now,absolute_url:"https://job-boards.greenhouse.io/dept/jobs/123"};
     return Response.json({jobs:[job,{...job,application_deadline:"2020-01-02"},{...job,absolute_url:"https://example.org/bad"},{...job,title:"Full Time Software Engineer"}]});
   }
   throw Error("Unavailable");
 };
 const rows=await fetchEmployerBoards();
 assert.deepEqual(rows.map(row=>row.author),["Replit","Netomi","DEPT"]);
 assert.ok(rows.every(row=>Date.parse(row.posted_at)===now));
}finally{globalThis.fetch=original;}
