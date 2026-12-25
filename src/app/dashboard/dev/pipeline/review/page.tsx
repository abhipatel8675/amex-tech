import { dayKey } from "./daily";
import { notFound } from "next/navigation";
import { listDrafts } from "./actions";
import ReviewList from "./ReviewList";
export const dynamic = "force-dynamic";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const data = await listDrafts().catch(() => null);
  if (!data) notFound();
  return (
    <ReviewList
      initialTab={(await searchParams).tab}
      today={dayKey(data.asOf)}
      {...data}
    />
  );
}
