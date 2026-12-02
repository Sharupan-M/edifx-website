"use client";
import { useEffect, useRef, useState } from "react";
import { PortfolioVideo } from "@/components/ui/portfolio-video";
import { Icon } from "@/components/ui/icon";
type Film = { title: string; category: string; image: string; src?: string; portrait?: boolean };
export function Highlights({ films, portrait = false }: { films: Film[]; portrait?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.intersectionRatio < .6) entry.target.querySelector('video')?.pause();
      });
    }, { root: el, threshold: [.1, .6] });
    Array.from(el.children).forEach(child => observer.observe(child));
    let frame = 0;
    const measureActive = () => {
      frame = 0;
      const left = el.getBoundingClientRect().left;
      let nearest = 0, distance = Infinity;
      Array.from(el.children).forEach((child, i) => {
        const delta = Math.abs(child.getBoundingClientRect().left - left);
        if (delta < distance) { nearest = i; distance = delta; }
      });
      setActive(nearest);
    };
    const updateActive = () => { if (!frame) frame = requestAnimationFrame(measureActive); };
    el.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) el.querySelectorAll('video').forEach(v => v.pause());
    });
    visibility.observe(el);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); visibility.disconnect(); el.removeEventListener("scroll", updateActive); };
  }, []);
  function go(index: number) {
    const el = track.current;
    const slide = el?.children[index] as HTMLElement | undefined;
    if (el && slide) el.scrollTo({ left: slide.offsetLeft - (el.children[0] as HTMLElement).offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  return <div className={`highlights${portrait ? " highlights-portrait" : ""}`} role="region" aria-roledescription="carousel" aria-label="Real estate highlights" data-reveal>
    <div ref={track} className="highlights-track" onPlayCapture={e => { track.current?.querySelectorAll('video').forEach(v => { if (v !== e.target) v.pause(); }); }}>
      {films.map((film, i) => <div className={`highlight-slide${(film.portrait ?? portrait) ? " highlight-slide-portrait" : ""}`} key={film.title} data-index={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${films.length}: ${film.title}`}><PortfolioVideo {...film} warm={Math.abs(i - active) <= 1} portrait={film.portrait ?? portrait} /></div>)}
    </div>
    <div className="highlights-controls"><button className="icon-button" aria-label="Previous highlight" disabled={active === 0} onClick={() => go(active - 1)}><Icon name="left" /></button><div className="highlights-progress" aria-label="Choose a highlight">{films.map((film, i) => <button key={film.title} aria-label={`Show ${film.title}`} aria-current={active === i ? 'true' : undefined} onClick={() => go(i)}><span /></button>)}</div><button className="icon-button" aria-label="Next highlight" disabled={active === films.length - 1} onClick={() => go(active + 1)}><Icon name="right" /></button></div>
  </div>;
}
