"use client";
import { useState } from "react";
const qualities = ["maxresdefault", "sddefault", "hqdefault"];
export function YouTubeThumbnail({ id, alt = "", className = "" }: { id: string; alt?: string; className?: string }) {
  const [quality, setQuality] = useState(0);
  const fallback = () => setQuality(current => Math.min(current + 1, qualities.length - 1));
  return <img key={`${id}-${quality}`} src={`https://i.ytimg.com/vi/${id}/${qualities[quality]}.jpg`} alt={alt} loading="lazy" decoding="async" className={className}
    onError={fallback} onLoad={event => { if (event.currentTarget.naturalWidth <= 120 && quality < qualities.length - 1) fallback(); }} />;
}
