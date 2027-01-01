import test from "node:test";
import assert from "node:assert/strict";
import {services,contactServiceOptions,resolveContactService,contactServiceHref} from "../src/data/services.ts";
import {servicePages} from "../src/data/servicePages.ts";
import {serviceGroups} from "../src/data/serviceCatalog.ts";
import {solutions} from "../src/data/solutions.ts";

test("the public grouped service directory covers every existing service route",()=>{
  const urls=serviceGroups.flatMap(group=>group.links.map(link=>link.href));
  assert.equal(serviceGroups.length,8);
  for(const service of services)assert.ok(urls.includes("/services/"+service.slug),service.slug);
  assert.ok(urls.includes("/hire-developers"));
  assert.equal(new Set(urls).size,urls.length);
});
test("solutions showcase contains the seven approved products with public destinations only",()=>{
  assert.deepEqual(solutions.map(product=>product.name),["IPO Sky","FirmsLedger","Get Salon","AttestBook","FairPour","Reel Agent","Lead Gen"]);
  for(const product of solutions){assert.match(product.href,/^\//);assert.doesNotMatch(product.href,/dashboard|workers\.dev|admin|login/);}
  for(const product of solutions.filter(p=>p.status.includes("demo on request")))assert.match(product.href,/^\/contact\?message=/);
});

test("social media is a real service under digital growth, with a specific case study and enquiry",()=>{
  const service=services.find(s=>s.slug==="social-media-marketing");
  assert.ok(service);
  const page=servicePages[service.slug];
  assert.equal(page.ctaLabel,"Discuss your content plan");
  assert.deepEqual(page.projectSlugs,["molar-ai"]);
  const group=serviceGroups.find(g=>g.title==="Digital growth");
  assert.ok(group.links.some(l=>l.href==="/services/"+service.slug));
  const url=new URL(contactServiceHref(service.title),"https://amextechnology.com");
  assert.equal(url.pathname,"/contact");
  assert.equal(resolveContactService(url.searchParams.get("service")),service.title);
  assert.equal(contactServiceOptions.filter(s=>s===service.title).length,1);
});

test("all existing service enquiry links and legacy aliases continue to resolve",()=>{
  for(const service of services){
    const url=new URL(contactServiceHref(service.title),"https://amextechnology.com");
    assert.equal(resolveContactService(url.searchParams.get("service")),service.title);
  }
  assert.equal(resolveContactService("Website"),"Websites & Web Apps");
  assert.equal(resolveContactService("Law firm website"),"Websites & Web Apps");
  assert.equal(resolveContactService("Google Business Profile setup"),"SEO, AEO & GEO");
  assert.equal(resolveContactService("Quick Bug Fix"),"Quick Bug Fix");
  assert.equal(resolveContactService("unknown"),"");
  assert.equal(resolveContactService(null),"");
});
