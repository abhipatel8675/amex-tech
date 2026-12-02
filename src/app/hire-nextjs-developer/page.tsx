import LocalLandingPage, { localPageMetadata } from "@/components/local/LocalLandingPage";
import { getLocalPage } from "@/data/localPages";

const page = getLocalPage("hire-nextjs-developer");

export const metadata = localPageMetadata(page);

export default function Page() {
  return <LocalLandingPage page={page} />;
}
