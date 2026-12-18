import assert from "node:assert/strict";
import {fetchJobBoards} from "../src/lib/prospects/sources.ts";
const original=globalThis.fetch;
const dates={pubDate:new Date().toISOString()};
const job={...dates,jobTitle:"Graphic Designer",jobType:["Contract"],url:"https://jobicy.com/jobs/example"};
try{
  globalThis.fetch=async url=>{
    if(url.includes("jobicy.com"))return Response.json({jobs:[job,{...job,jobType:["Full-Time"]},{...job,url:"https://example.org/bad"},{...job,expiryDate:"2020-01-01"},{...job,jobTitle:"Bookkeeper"}]});
    if(url.includes("himalayas.app"))return Response.json({jobs:[{...dates,title:"Paid Search Specialist",employmentType:"Contractor",applicationLink:"https://himalayas.app/companies/test/jobs/ppc"}]});
    if(url.includes("wordpress.net"))return new Response("<item><title>Website developer freelancer</title><pubDate>"+dates.pubDate+"</pubDate><link>https://jobs.wordpress.net/job/test/</link></item>");
    if(url.includes("weworkremotely.com"))return new Response("<item><title>Brand designer</title><type>Contract</type><pubDate>"+dates.pubDate+"</pubDate><link>https://weworkremotely.com/remote-jobs/test</link></item>");
    if(url.includes("remoteok.com"))return Response.json([]);
    throw Error("outage");
  };
  const rows=await fetchJobBoards();
  assert.deepEqual(rows.map(x=>x.community).sort(),["Himalayas","Jobicy","We Work Remotely","WordPress Jobs"]);
  console.log("Feed filters, attribution, link checks and partial outage passed");
} finally {globalThis.fetch=original;}
