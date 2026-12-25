import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { notFound } from "next/navigation";
import Notes from "./Notes";
export default async function Page() {
  if (
    (!localReview && process.env.NODE_ENV !== "production") ||
    (await currentUser())?.role !== "dev"
  )
    notFound();
  return (
    <main className="view">
      <span className="eyebrow">Manual applications</span>
      <h1>Craigslist</h1>
      <p className="sub mb-5">
        Open a local search, check the posting and reply directly using the
        contact method provided. Amex does not import listings or send replies
        here.
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        {Object.entries({
          losangeles: "Los Angeles",
          orangecounty: "Orange County",
          inlandempire: "Inland Empire",
          sandiego: "San Diego",
          sfbay: "SF Bay Area",
        }).map(([city, label]) => (
          <section
            className="bg-white rounded-xl border border-stone-200 p-4"
            key={city}
          >
            <strong>{label}</strong>
            <div className="flex flex-wrap gap-4 mt-2">
              {Object.entries({
                cpg: "Computer gigs",
                web: "Web design",
                sof: "Software",
              }).map(([category, title]) => (
                <a
                  className="textLink"
                  key={category}
                  href={
                    "https://" + city + ".craigslist.org/search/" + category
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  {title} ↗
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
      <Notes />
    </main>
  );
}
