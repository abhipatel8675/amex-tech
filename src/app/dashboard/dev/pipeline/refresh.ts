"use server";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { freelancerFeed } from "@/lib/prospects/freelancerCache";
import { listing, listingExclusion, exclusionText, traceFreelancerId } from "@/lib/prospects/freelancer";
import { projectFit } from "@/lib/prospects/projectFit";
import { qualify } from "./qualify";
async function requireDeveloper() {
  if (
    (!localReview && process.env.NODE_ENV !== "production") ||
    (await currentUser())?.role !== "dev"
  )
    throw Error("Developer sign-in required.");
}
export async function refreshProjects() {
  await requireDeveloper();
  const result = await freelancerFeed(true);
  return { failed: result.failed, total: result.total };
}

export async function lookupProject(id: number) {
  await requireDeveloper();
  if (!Number.isSafeInteger(id) || id <= 0 || id >= 1e12) return null;
  const response = await fetch(
    "https://www.freelancer.com/api/projects/0.1/projects/" +
      id +
      "/?compact=true&owner_info=true&full_description=true",
    { cache: "no-store", signal: AbortSignal.timeout(8000) }
  );
  if (response.status === 404) return null;
  if (!response.ok) throw Error("Project lookup unavailable");
  const data = await response.json();
  if (data.status !== "success" || data.result?.id !== id) return null;
  const item = listing(data.result, Date.now(), true);
  if (!item) return null;
  const source = "Freelancer projects";
  const title = [item.title, item.budget, item.brief].join(" ");
  if (!projectFit(title, source)) return null;
  const fit = qualify(title, source, "jobboard", item.title);
  return {
    ...item,
    heading: item.title,
    title: title.slice(0, 215),
    source,
    projectId: id,
    service: fit?.service ?? "Project review",
    question: fit?.draft ?? "Review the full scope before bidding.",
    score: fit?.score ?? 0,
    date: new Date(item.posted).toISOString().slice(0, 10),
  };
}


// Read-only diagnostic: no bidding, refresh schedule or search-term changes.
export async function diagnoseProject(id:number){
 await requireDeveloper();
 if(!Number.isSafeInteger(id)||id<=0||id>=1e12)throw Error("Invalid project ID");
 const snapshot=await freelancerFeed();
 const queries=traceFreelancerId(snapshot.queries,id);
 const item=snapshot.items.find(row=>row.id===id);
 const source="Freelancer projects";
 if(item){
   const eligible=Boolean(qualify([item.title,item.budget,item.preview,item.brief].join("\n"),source,"jobboard",item.title));
   return {checked:snapshot.checked,queries,eligibility:eligible?"Passed feed and qualification; UI filters or prior submitted/skipped state may hide it.":"Excluded at company-fit/project qualification after discovery."};
 }
 const response=await fetch("https://www.freelancer.com/api/projects/0.1/projects/"+id+"/?compact=true&owner_info=true&full_description=true",{cache:"no-store",signal:AbortSignal.timeout(8000)}).catch(()=>null);
 if(!response||!response.ok)return {checked:snapshot.checked,queries,eligibility:response?.status===404?"Direct public lookup did not find this ID.":"Direct public lookup unavailable; eligibility unverified."};
 const data=await response.json().catch(()=>null);
 if(data?.status!=="success"||data.result?.id!==id)return {checked:snapshot.checked,queries,eligibility:"Direct public lookup did not confirm this ID."};
 const lookupTime=Date.now();
 const reason=listingExclusion(data.result,lookupTime);
 const direct=listing(data.result,lookupTime,true);
 return {checked:snapshot.checked,queries,eligibility:reason?exclusionText[reason]:direct&&!qualify([direct.title,direct.budget,direct.preview,direct.brief].join("\n"),source,"jobboard",direct.title)?"Excluded by company-fit/project qualification.":"Direct lookup currently passes the eligibility checks. Search membership remains limited to the recorded page."};
}
