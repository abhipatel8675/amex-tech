import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { notFound } from "next/navigation";
import Settings from "./Settings";
export default async function Page() {
  if (!localReview || (await currentUser())?.role !== "dev") notFound();
  return <Settings />;
}
