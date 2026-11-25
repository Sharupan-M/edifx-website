import { pageMetadata } from "@/lib/seo";
import { BlogPosts } from "@/components/sections/blog-posts";
export const metadata = pageMetadata("/blog", "Video Editing Guides & Real Estate Film Tips | EDIFX", "Practical guides to real estate video editing, short-form storytelling and preparing footage for your video editor. Read the EDIFX Studios editing journal.");
export default function Blog() {
  return <><section className="section portfolio-intro"><span className="eyebrow">EDIFX / THE EDITING JOURNAL</span><h1>BEHIND THE CUT.<br /><span>BEYOND THE FRAME.</span></h1><p>Ideas, practical guides and a closer look at the craft of visual storytelling.</p></section><BlogPosts /><section className="section contact expertise-contact"><span className="eyebrow">FROM IDEAS TO THE FINAL CUT</span><h2>HAVE A STORY<br /><span>IN MIND?</span></h2><a href="/#contact" className="button primary">Let’s create it ↗</a></section></>;
}
