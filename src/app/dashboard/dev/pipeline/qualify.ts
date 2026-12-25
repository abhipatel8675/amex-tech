import { projectFit } from "@/lib/prospects/projectFit";
import { analyzeRequest } from "@/lib/prospects/intent";
export function qualify(
  text: string,
  source: string,
  platform: string,
  title?: string | null
) {
  if (!projectFit(text, source)) return null;
  if (platform === "hn" && !/contract|freelanc/i.test(text)) return null;
  if (
    platform === "jobboard" &&
    source !== "Freelancer projects" &&
    !/developer|website|wordpress|automation|shopify|web design|mobile app|woocommerce|next\.js|seo specialist|software engineer|react native|crm|gohighlevel|ai agent|web app|saas|mvp|chatbot/i.test(
      title ?? ""
    )
  )
    return null;
  const match = analyzeRequest(
    text,
    platform === "jobboard" || platform === "hn"
  );
  if (!match.explicit || !match.draft) return null;
  return { ...match, draft: match.draft };
}
