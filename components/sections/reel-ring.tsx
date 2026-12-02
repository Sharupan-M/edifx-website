"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { VideoButton } from "@/components/ui/video-button";
import { PortfolioVideo } from "@/components/ui/portfolio-video";
import { Icon } from "@/components/ui/icon";
type Film = { title: string; category: string; image: string; src?: string };
export function ReelRing({ films }: { films: Film[] }) {
  const [position, setPosition] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<{x:number;y:number} | null>(null);
  const suppressClickUntil = useRef(0);
  const cursorX = useRef<number | null>(null);
  const active = ((Math.round(position) % films.length) + films.length) % films.length;
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const timer = window.setInterval(() => {
      const el = root.current;
      if (!el || paused || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches || el.matches(':hover') || el.contains(document.activeElement) || el.querySelector('dialog[open]')) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < innerHeight) setPosition(p => Math.round(p) + 1);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [paused]);
  useEffect(() => {
    root.current?.querySelectorAll('video').forEach(v => v.pause());
  }, [active]);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) el.querySelectorAll('video').forEach(v => v.pause());
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const stage = root.current?.querySelector<HTMLElement>('.reel-ring-stage');
    if (!stage) return;
    let accumulated = 0;
    let lastEvent = -Infinity;
    let gestureStart = 0;
    let nextRotates = true;
    let rotatingGesture = false;
    let turned = false;
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey || root.current?.querySelector('dialog[open]')) return;
      const raw = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (!raw) return;
      const now = performance.now();
      // Keep trackpad momentum within one gesture, rather than rotating on every event.
      if (now - lastEvent > 160) {
        rotatingGesture = nextRotates;
        accumulated = 0;
        turned = false;
        gestureStart = now;
        if (!rotatingGesture) nextRotates = true;
      }
      lastEvent = now;
      // A second gesture scrolls normally. Long continuous scrolling also releases the page.
      if (!rotatingGesture || (turned && now - gestureStart > 700)) {
        rotatingGesture = false;
        return;
      }
      event.preventDefault();
      if (turned) return;
      const delta = raw * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stage.clientHeight : 1);
      accumulated += delta;
      if (Math.abs(accumulated) >= 25) {
        setPosition(p => p + Math.sign(accumulated));
        turned = true;
        nextRotates = false;
      }
    };
    const reset = () => { accumulated = 0; lastEvent = -Infinity; };
    stage.addEventListener('wheel', wheel, { passive: false });
    stage.addEventListener('pointerleave', reset);
    return () => {
      stage.removeEventListener('wheel', wheel);
      stage.removeEventListener('pointerleave', reset);
    };
  }, []);
  function select(index: number) {
    let delta = index - active;
    if (delta > films.length / 2) delta -= films.length;
    if (delta < -films.length / 2) delta += films.length;
    setPosition(p => Math.round(p) + delta);
  }
  return <div ref={root} className="reel-ring reel-coverflow" role="region" aria-roledescription="carousel" aria-label="Real estate reels" onKeyDown={e => {
    if ((e.target as HTMLElement).closest('video, dialog')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); setPosition(p => p + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); setPosition(p => p - 1); }
  }}>
    <div className="reel-ring-stage" tabIndex={0} aria-label="Move your cursor left or right to rotate reels, or use arrow keys or swipe"
      onPointerEnter={e => { if (e.pointerType === 'mouse') cursorX.current = e.clientX; }}
      onPointerMove={e => {
        if (e.pointerType !== 'mouse') return;
        const previous = cursorX.current;
        cursorX.current = e.clientX;
        if (root.current?.querySelector('dialog[open]') || (e.target as HTMLElement).closest('.reel-ring-card')) return;
        if (previous === null || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if ((e.target as HTMLElement).closest('video') || [...(root.current?.querySelectorAll('video') || [])].some(v => !v.paused)) return;
        const dx = e.clientX - previous;
        if (Math.abs(dx) > 100) return;
        setPosition(p => p + dx / 180);
      }}
      onPointerLeave={() => { cursorX.current = null; if (!root.current?.querySelector("dialog[open]")) setPosition(p => Math.round(p)); }}
      onClickCapture={e => { if (performance.now() < suppressClickUntil.current) { e.preventDefault(); e.stopPropagation(); } }}
      onTouchStart={e => {
      if ((e.target as HTMLElement).closest('video, dialog')) return;
      touch.current = {x:e.touches[0].clientX,y:e.touches[0].clientY};
    }} onTouchEnd={e => {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX - touch.current.x;
      const dy = e.changedTouches[0].clientY - touch.current.y;
      if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) { suppressClickUntil.current = performance.now() + 450; setPosition(p => Math.round(p) + (dx < 0 ? 1 : -1)); }
      touch.current = null;
    }} onTouchCancel={() => { touch.current = null; }}>
      <div className="reel-ring-orbit">
        {films.map((film,i) => {
          const offset = ((i - position + films.length * 10000 + films.length / 2) % films.length) - films.length / 2;
          const distance = Math.abs(offset);
          return <div key={film.title} className={`reel-ring-card${i === active ? ' is-active' : ''}`} style={{
            '--offset': offset,
            '--card-scale': Math.max(.55, 1 - distance * .18),
            '--tilt': `${offset * -12}deg`,
            zIndex: 10 - Math.round(distance * 2),
            opacity: distance > 2.6 ? 0 : Math.max(.25, 1 - distance * .24),
          } as CSSProperties} role="group" aria-roledescription="slide" aria-label={`${i+1} of ${films.length}: ${film.title}`} aria-hidden={distance > 2.6} inert={distance > 2.6}>
          <PortfolioVideo {...film} posterOnly warm={distance <= 1.5} />
          {i === active ? <VideoButton portrait title={`Play ${film.title}`} src={film.src} className="reel-card-open"><span className="reel-card-play"><Icon name="play" /></span><span className="reel-card-watch">{film.src ? "Watch reel" : "Preview reel"}</span></VideoButton> : <button className="reel-card-open" aria-label={`Center ${film.title}`} onClick={() => select(i)}><span className="reel-card-watch">View reel</span></button>}

        </div>})}
      </div>
    </div>
    <p className="reel-ring-status">Click a side card to center · Click the center card to watch</p>
    <div className="highlights-controls"><button className="icon-button" aria-label="Previous reel" onClick={() => setPosition(p => p - 1)}><Icon name="left" /></button><div className="highlights-progress">{films.map((film,i) => <button key={film.title} aria-label={`Show ${film.title}`} aria-current={active === i ? 'true' : undefined} onClick={() => select(i)}><span /></button>)}</div><button className="icon-button" aria-label="Next reel" onClick={() => setPosition(p => p + 1)}><Icon name="right" /></button></div>
    <button className="coverflow-pause" onClick={() => setPaused(p => !p)} aria-pressed={paused}>{paused ? 'Resume auto rotation' : 'Pause auto rotation'}</button>
    <p className="reel-ring-status" aria-live="polite" aria-atomic="true">{String(active+1).padStart(2,'0')} / {String(films.length).padStart(2,'0')} — {films[active].title}</p>
  </div>;
}
