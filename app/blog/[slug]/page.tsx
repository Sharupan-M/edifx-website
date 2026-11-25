import { notFound, permanentRedirect } from "next/navigation";
import { posts } from "@/lib/blog";

// Preserve existing bookmarks without maintaining separate article pages.
export const dynamicParams = false;
export function generateStaticParams() { return posts.map(({ slug }) => ({ slug })); }
export default async function ArticleRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!posts.some(post => post.slug === slug)) notFound();
  permanentRedirect(`/blog#${slug}`);
}
