"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function HeroVideo({ src }: { src: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const wantsPlayback = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);
  useEffect(() => {
    const el = video.current;
    if (!el || !src) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    wantsPlayback.current = !motion.matches && !connection?.saveData;
    let visible = false;
    const syncPlayback = () => {
      if (visible && !document.hidden && wantsPlayback.current) {
        void el.play().catch(() => setPlaying(false));
      } else el.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(el);
    const stop = () => { if (motion.matches) { wantsPlayback.current = false; el.pause(); } };
    motion.addEventListener("change", stop);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      motion.removeEventListener("change", stop);
      el.pause();
    };
  }, [src]);
  async function toggle() {
    const el = video.current;
    if (!el) return;
    wantsPlayback.current = el.paused;
    if (!el.paused) el.pause();
    else try { await el.play(); } catch { setFailed(true); }
  }
  return <>
    {(!src || failed) && <div className="hero-scene" role="img" aria-label="Sunlit contemporary villa and turquoise pool, framed by palms beneath a soft blue sky">
      {sceneFailed ? <Image className="hero-scene-fallback" src="/images/villa.webp" alt="" fill sizes="100vw" priority /> : <>
        <div className="hero-depth-layer hero-depth-sky"><Image src="/images/hero/sky.webp" alt="" fill sizes="100vw" priority onError={() => setSceneFailed(true)} /></div>
        <div className="hero-depth-layer hero-depth-villa"><Image src="/images/hero/villa-cutout.webp" alt="" fill sizes="100vw" priority onError={() => setSceneFailed(true)} /></div>
        <div className="hero-depth-layer hero-depth-palms"><Image src="/images/hero/palms.webp" alt="" fill sizes="100vw" onError={() => setSceneFailed(true)} /></div>
      </>}
    </div>}
    {src && !failed && <video ref={video} className="hero-image hero-video" src={src} muted loop playsInline preload="none" poster="/images/showreel-poster.webp" aria-label="EDIFX showreel" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />}
    {src && !failed && <button className="hero-video-control" onClick={toggle} aria-label={playing ? "Pause showreel" : "Play showreel"}>{playing ? <Pause size={17} /> : <Play size={17} />}<span>{playing ? "Pause" : "Play"}</span></button>}
  </>;
}
