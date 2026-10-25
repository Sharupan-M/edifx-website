import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/lib/blog";
export const dynamicParams = false;
export function generateStaticParams() { return posts.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find(p => p.slug === slug);
  return post ? { title: `${post.title} | EDIFX Studios`, description: post.excerpt } : {};
}
export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find(p => p.slug === slug);
  if (!post) notFound();
  return <article className="section blog-article"><Link href="/blog" className="expertise-back">← ALL ARTICLES</Link><header><span className="eyebrow">{post.category} / EDIFX STUDIOS</span><h1>{post.title}</h1><p className="blog-lead">{post.excerpt}</p></header><div className="blog-article-image"><Image src={`/images/${post.image}.jpg`} alt={post.alt} fill sizes="(max-width: 900px) 100vw, 900px" /></div><div className="blog-body">{post.sections.map(([heading, copy]) => <section key={heading}><h2>{heading}</h2><p>{copy}</p></section>)}<div className="blog-article-cta"><h2>Let’s put your ideas into motion.</h2><a className="button primary" href="/#contact">Talk about your project ↗</a></div><nav className="blog-related" aria-label="More articles"><span className="eyebrow">KEEP READING</span>{posts.filter(p => p.slug !== slug).map(p => <Link key={p.slug} href={`/blog/${p.slug}`}>{p.title} ↗</Link>)}</nav></div></article>;
}
