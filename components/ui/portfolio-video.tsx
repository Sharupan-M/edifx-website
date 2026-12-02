"use client";
import Image from "@/components/ui/scroll-image";
import { VideoButton } from "./video-button";
import { Icon } from "./icon";
import { YouTubeThumbnail } from "./youtube-thumbnail";
import { youtubeId } from "@/lib/video";
import { YouTubeVideo } from "./youtube-video";
import { useState } from "react";
export function PortfolioVideo({ src, image, title, category, posterOnly = false, portrait = false, popup = false, warm = false }: { warm?: boolean; popup?: boolean; portrait?: boolean; posterOnly?: boolean; src?: string; image: string; title: string; category: string }) {
  const [failed, setFailed] = useState(false);
  const [poster, setPoster] = useState<string>();
  const [started, setStarted] = useState(false);
  const youtube = youtubeId(src);
  return <article className="portfolio-film">
    <div className="portfolio-media" style={portrait ? { aspectRatio: "9 / 16" } : undefined}>
      {popup && src ? <><Image warm={warm} src={`/images/${image}.webp`} alt={`${title} video thumbnail`} fill sizes="(max-width: 700px) 100vw, 33vw" /><VideoButton title={`Play ${title}`} src={src} portrait className="reel-card-open"><span className="reel-card-play"><Icon name="play" /></span><span className="reel-card-watch">Watch reel</span></VideoButton></> : youtube && !posterOnly ? <YouTubeVideo id={youtube} title={title} /> : youtube && posterOnly ? <YouTubeThumbnail id={youtube} alt={`${title} video thumbnail`} className="youtube-thumbnail" /> : src && !failed && !posterOnly ? <><video controls playsInline preload="none" poster={poster} onPlay={() => setStarted(true)} src={src} aria-label={title} onError={() => setFailed(true)} />{!poster && !started && <Image warm={warm} className="video-poster-preview" src={`/images/${image}.webp`} alt={`${title} video thumbnail`} fill sizes={portrait ? "(max-width: 700px) 170px, 270px" : "(max-width: 700px) 90vw, 850px"} onLoad={event => setPoster(event.currentTarget.currentSrc)} />}</> : <><Image warm={warm} src={`/images/${image}.webp`} alt={src ? `${title} video thumbnail` : `${title} — illustrative concept photography`} fill sizes="(max-width: 700px) 100vw, 50vw" /><span className="portfolio-placeholder">{failed ? "Video unavailable" : src ? "Watch project film" : "Concept · Film coming soon"}</span></>}
    </div>
    <div className="portfolio-caption"><span className="eyebrow">{category}</span><h3>{title}</h3></div>
  </article>;
}
