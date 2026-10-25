import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog";
import { site } from "@/lib/site-config";
export default function sitemap(): MetadataRoute.Sitemap {
  return site.url && site.indexable
    ? [
        { url: site.url, changeFrequency: "monthly", priority: 1 },
        { url: `${site.url}/portfolio`, changeFrequency: "monthly", priority: 0.8 },
        { url: `${site.url}/blog`, changeFrequency: "monthly", priority: 0.7 },
        ...posts.map(post => ({ url: `${site.url}/blog/${post.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
      ]
    : [];
}
