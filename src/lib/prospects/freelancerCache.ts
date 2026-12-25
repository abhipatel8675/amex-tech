import { getCache } from "@vercel/functions";
import { searchFreelancer } from "./freelancer";
type Snapshot = Awaited<ReturnType<typeof searchFreelancer>>;
let running: Promise<Snapshot> | undefined;
let latest: Snapshot | undefined;
async function read(force: boolean) {
  const cache = getCache();
  const key = "amex-freelancer-active-v7";
  const last =
    latest ?? ((await cache.get(key).catch(() => null)) as Snapshot | null);
  if (
    !force &&
    last &&
    Date.now() - last.checked < (last.failed ? 300000 : 900000)
  )
    return last;
  const next = await searchFreelancer();
  if (next.failed === next.total && last) throw Error("Freelancer unavailable");
  latest = next;
  await cache
    .set(key, next, {
      ttl: next.failed ? 300 : 900,
      name: "Freelancer projects",
    })
    .catch(() => {});
  return next;
}
export function freelancerFeed(force = false) {
  return (running ??= read(force).finally(() => {
    running = undefined;
  }));
}
