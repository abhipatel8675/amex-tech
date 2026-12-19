import assert from "node:assert/strict";
import {fetchReddit} from "../src/lib/prospects/sources.ts";
const original=globalThis.fetch;
const input={subreddits:["r/forhire","ForHire"],search:"hiring"};
let calls=0;
const item={name:"t3_abc",permalink:"/r/forhire/comments/abc/test/",author:"test",title:"Hiring a designer",subreddit:"forhire",created_utc:1700000000};
try{
  globalThis.fetch=async (url,init)=>{
    calls++;
    if(url.endsWith("access_token"))return Response.json({access_token:"mock"});
    assert.equal(init.headers.Authorization,"Bearer mock");
    if(url.includes("/search?"))assert.match(url,/sort=new&t=day/);
    else assert.match(url,/\/r\/forhire\/new/);
    const children=[item,{...item,name:"other",selftext:"[removed]"},{...item,name:"bad",permalink:"//example.org"}].map(data=>({data}));
    return Response.json({data:{children}});
  };
  process.env.REDDIT_COMMERCIAL_APPROVED="false";
  await assert.rejects(fetchReddit(input),/commercial access/);
  assert.equal(calls,0);
  Object.assign(process.env,{REDDIT_COMMERCIAL_APPROVED:"true",REDDIT_CLIENT_ID:"mock",REDDIT_CLIENT_SECRET:"mock"});
  await assert.rejects(fetchReddit({...input,subreddits:[] ,search:""}),/Choose/);
  const result=await fetchReddit(input);
  assert.equal(calls,3);
  assert.equal(result.length,1);
  assert.equal(result[0].url,"https://www.reddit.com"+item.permalink);
  assert.equal(result[0].community,"r/forhire");
}finally{globalThis.fetch=original}
