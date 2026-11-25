"use client";
import Image from "next/image";
import { VideoButton } from "./video-button";
import { Icon } from "./icon";
import { YouTubeThumbnail } from "./youtube-thumbnail";
import { youtubeId } from "@/lib/video";
import { YouTubeVideo } from "./youtube-video";
import { useState } from "react";
export function PortfolioVideo({ src, image, title, category, posterOnly = false, portrait = false, popup = false }: { popup?: boolean; portrait?: boolean; posterOnly?: boolean; src?: string; image: string; title: string; category: string }) {
  const [failed, setFailed] = useState(false);
  const youtube = youtubeId(src);
  return <article className="portfolio-film">
    <div className="portfolio-media" style={portrait ? { aspectRatio: "9 / 16" } : undefined}>
      {popup && src ? <><Image src={`/images/${image}.jpg`} alt={`${title} video thumbnail`} fill sizes="(max-width: 700px) 100vw, 33vw" /><VideoButton title={`Play ${title}`} src={src} portrait className="reel-card-open"><span className="reel-card-play"><Icon name="play" /></span><span className="reel-card-watch">Watch reel</span></VideoButton></> : youtube && !posterOnly ? <YouTubeVideo id={youtube} title={title} /> : youtube && posterOnly ? <YouTubeThumbnail id={youtube} alt={`${title} video thumbnail`} className="youtube-thumbnail" /> : src && !failed && !posterOnly ? <video controls playsInline preload="none" poster={`/images/${image}.jpg`} src={src} aria-label={title} onError={() => setFailed(true)} /> : <><Image src={`/images/${image}.jpg`} alt={src ? `${title} video thumbnail` : `${title} — illustrative concept photography`} fill sizes="(max-width: 700px) 100vw, 50vw" /><span className="portfolio-placeholder">{failed ? "Video unavailable" : src ? "Watch project film" : "Concept · Film coming soon"}</span></>}
    </div>
    <div className="portfolio-caption"><span className="eyebrow">{category}</span><h3>{title}</h3></div>
  </article>;
}
