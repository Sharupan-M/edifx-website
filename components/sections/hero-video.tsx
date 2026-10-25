"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function HeroVideo({ src }: { src: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = video.current;
    if (!el || !src) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!motion.matches && !connection?.saveData) void el.play().catch(() => setPlaying(false));
    const stop = () => { if (motion.matches) el.pause(); };
    motion.addEventListener("change", stop);
    return () => motion.removeEventListener("change", stop);
  }, [src]);
  async function toggle() {
    const el = video.current;
    if (!el) return;
    if (!el.paused) el.pause();
    else try { await el.play(); } catch { setFailed(true); }
  }
  return <>
    <Image className="hero-image" src="/images/villa.jpg" alt="Contemporary villa framed by palms, with a tranquil swimming pool" fill sizes="100vw" preload />
    {src && !failed && <video ref={video} className="hero-image hero-video" src={src} muted loop playsInline preload="none" poster="/images/villa.jpg" aria-label="EDIFX showreel" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />}
    {src && !failed && <button className="hero-video-control" onClick={toggle} aria-label={playing ? "Pause showreel" : "Play showreel"}>{playing ? <Pause size={17} /> : <Play size={17} />}<span>{playing ? "Pause" : "Play"}</span></button>}
  </>;
}
