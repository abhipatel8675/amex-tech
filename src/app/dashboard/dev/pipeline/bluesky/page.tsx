import FeedPage from "../email-feed/Feed";
export const metadata = { title: "Bluesky feed" };
export default function Page() {
  return <FeedPage feed="bluesky" />;
}
