import FeedPage from "../email-feed/Feed";
export const metadata = { title: "Hacker News feed" };
export default function Page() {
  return <FeedPage feed="hacker-news" />;
}
