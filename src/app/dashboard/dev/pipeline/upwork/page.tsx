import { notFound } from "next/navigation";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { drafts } from "./actions";
import Editor from "./Editor";
export const metadata = { title: "Upwork proposal drafts" };
export default async function Page() {
  if (
    (!localReview && process.env.NODE_ENV !== "production") ||
    (await currentUser())?.role !== "dev"
  )
    notFound();
  const rows = await drafts().catch(() => null);
  return (
    <main className="view">
      <span className="eyebrow">Upwork</span>
      <h1>Proposal drafts</h1>
      <p className="sub">
        Private drafts only. Job imports and direct submission require approved
        API access. No Connects are spent here.
      </p>
      <div className="my-4 flex flex-wrap gap-5">
        <a
          className="textLink"
          href="https://www.upwork.com/developer/keys/apply"
          target="_blank"
          rel="noreferrer"
        >
          Review API access ↗
        </a>
        <a
          className="textLink"
          href="https://support.upwork.com/hc/en-us/articles/115015857647-How-to-request-an-API-key-from-Upwork"
          target="_blank"
          rel="noreferrer"
        >
          Eligibility requirements ↗
        </a>
      </div>
      {rows ? (
        <Editor initial={rows} />
      ) : (
        <p role="alert">Private storage unavailable. Refresh before editing.</p>
      )}
    </main>
  );
}
