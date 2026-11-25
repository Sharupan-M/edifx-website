"use client";
import { useState } from "react";
import { YouTubeThumbnail } from "./youtube-thumbnail";
export function YouTubeVideo({ id, title, autoPlay = false }: { id: string; title: string; autoPlay?: boolean }) {
  const [started, setStarted] = useState(autoPlay);
  return <div className="youtube-player">
    {started ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : <button className="youtube-start" onClick={() => setStarted(true)} aria-label={`Play ${title}`}><YouTubeThumbnail id={id} /><span>▶ Play video</span></button>}
    <a className="youtube-fallback" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
  </div>;
}
