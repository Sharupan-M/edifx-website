"use client";
import Image from "next/image";
import { useState } from "react";
export function PortfolioVideo({ src, image, title, category }: { src?: string; image: string; title: string; category: string }) {
  const [failed, setFailed] = useState(false);
  return <article className="portfolio-film">
    <div className="portfolio-media">
      {src && !failed ? <video controls playsInline preload="none" poster={`/images/${image}.jpg`} src={src} aria-label={title} onError={() => setFailed(true)} /> : <><Image src={`/images/${image}.jpg`} alt={`${title} — illustrative concept photography`} fill sizes="(max-width: 700px) 100vw, 50vw" /><span className="portfolio-placeholder">{failed ? "Video unavailable" : "Concept · Film coming soon"}</span></>}
    </div>
    <div className="portfolio-caption"><span className="eyebrow">{category}</span><h3>{title}</h3></div>
  </article>;
}
