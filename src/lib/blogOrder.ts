import type { BlogPost } from "@/data/blog";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// Every blog listing goes through this, so the newest post is always first.
// A post without a valid YYYY-MM-DD publishedAt fails the build instead of
// silently sinking to the bottom of the list.
export function sortBlogPosts(posts: BlogPost[]): BlogPost[] {
  for (const post of posts) {
    if (!DATE_PATTERN.test(post.publishedAt) || Number.isNaN(Date.parse(post.publishedAt))) {
      throw new Error(`Blog post "${post.slug}" has an invalid publishedAt "${post.publishedAt}" (expected YYYY-MM-DD).`);
    }
  }
  return [...posts].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}
