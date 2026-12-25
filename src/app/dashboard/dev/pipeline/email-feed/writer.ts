import { compose, portfolioMatch } from "../compose";
import { profile } from "../wordpress/listing";
import {
  type Sender,
  linksAllowed,
  matchQuery,
  portfolio,
  signed,
} from "./sender";
export async function writeEmail(
  brief: string,
  sender: Sender,
  wordpress = false
) {
  const clean = brief.replace(/[\w.+-]+@[\w.-]+\.\w+/gi, "[email removed]");
  const body = await compose(
    clean,
    sender === "person" ? "person-email" : "company-email"
  );
  if (!body?.trim()) return "";
  const allowed = linksAllowed(clean);
  const matches = allowed
    ? await portfolioMatch(matchQuery(clean)).catch(() => null)
    : null;
  const message = ["Hi,", body.trim(), portfolio(clean, matches?.items ?? [])]
    .filter(Boolean)
    .join("\n\n");
  return wordpress
    ? signed(message, sender) + (allowed ? "\n" + profile : "")
    : message;
}
