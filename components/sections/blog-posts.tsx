"use client";

import { useEffect, useRef } from "react";
import Image from "@/components/ui/scroll-image";
import { posts } from "@/lib/blog";

export function BlogPosts() {
  const list = useRef<HTMLElement>(null);
  useEffect(() => {
    let frame = 0;
    const revealLinkedPost = () => {
      const slug = window.location.hash.slice(1);
      const post = Array.from(list.current?.querySelectorAll("details") ?? []).find(el => el.id === slug);
      if (!post) return;
      post.open = true;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => post.scrollIntoView({ block: "start" }));
    };
    revealLinkedPost();
    window.addEventListener("hashchange", revealLinkedPost);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", revealLinkedPost); };
  }, []);

  return <section ref={list} className="section journal-posts" aria-label="Latest articles">
    {posts.map((post, index) => <details className="journal-post" id={post.slug} key={post.slug}>
      <summary className="journal-post-summary">
        <div className="journal-post-image"><Image src={`/images/${post.image}.webp`} alt={post.alt} fill sizes="(max-width: 700px) 90vw, 40vw" /></div>
        <div className="journal-post-copy">
          <span className="eyebrow">{String(index + 1).padStart(2, "0")} / {post.category}</span>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
          <span className="journal-post-action"><span className="journal-open-label">Read article</span><span className="journal-close-label">Close article</span><span className="journal-toggle" aria-hidden="true">+</span></span>
        </div>
      </summary>
      <div className="journal-post-body">
        {post.sections.map(([heading, copy]) => <section key={heading}><h3>{heading}</h3><p>{copy}</p></section>)}
        <div className="journal-post-end"><a href="/#contact" className="text-link">Talk about your project ↗</a><button type="button" onClick={event => {
          const details = event.currentTarget.closest("details");
          if (details) { details.open = false; details.querySelector("summary")?.focus({ preventScroll: true }); details.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }
        }}>Close article ↑</button></div>
      </div>
    </details>)}
  </section>;
}
