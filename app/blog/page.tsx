import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { posts } from "@/lib/blog";
export const metadata: Metadata = { title: "Blog | EDIFX Studios", description: "Thoughts on real estate films, creator content and the craft of video editing from EDIFX Studios." };
export default function Blog() {
  return <><section className="section portfolio-intro"><span className="eyebrow">EDIFX / THE EDITING JOURNAL</span><h1>BEHIND THE CUT.<br /><span>BEYOND THE FRAME.</span></h1><p>Ideas, practical guides and a closer look at the craft of visual storytelling.</p></section><section className="section blog-list" aria-label="Latest articles">{posts.map((post, index) => <article className={`blog-card${index === 0 ? " blog-featured" : ""}`} key={post.slug}><Link href={`/blog/${post.slug}`} className="blog-card-link"><div className="blog-image"><Image src={`/images/${post.image}.jpg`} alt={post.alt} fill sizes={index === 0 ? "(max-width: 700px) 100vw, 60vw" : "(max-width: 700px) 100vw, 45vw"} /></div><div className="blog-card-copy"><span className="eyebrow">{index === 0 ? "FEATURED / " : ""}{post.category}</span><h2>{post.title}</h2><p>{post.excerpt}</p><span className="blog-read">Read article <span aria-hidden="true">↗</span></span></div></Link></article>)}</section><section className="section contact expertise-contact"><span className="eyebrow">FROM IDEAS TO THE FINAL CUT</span><h2>HAVE A STORY<br /><span>IN MIND?</span></h2><a href="/#contact" className="button primary">Let’s create it ↗</a></section></>;
}
