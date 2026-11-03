"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { VideoButton } from "@/components/ui/video-button";
import { projectVideos } from "@/lib/expertise";
const films = [
  { title: "Spaces that speak.", category: "Real estate films", image: "villa", slug: "real-estate-video-editing", key: "Modern Villa" },
  { title: "Details. Desire.", category: "Brand & product stories", image: "product", slug: "product-videos", key: "The Product Story" },
  { title: "Your voice. Amplified.", category: "Creator content", image: "creator", slug: "youtube-video-editing", key: "Creator Stories" },
  { title: "Feel it all again.", category: "Event films", image: "event", slug: "event-video-editing", key: "The Event Film" },
];
export function ScrollPortfolio() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = section.current!, rail = track.current!;
    const media = matchMedia("(min-width: 901px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    const paint = () => {
      frame = 0;
      if (!media.matches) { el.style.removeProperty("height"); rail.style.removeProperty("transform"); el.dataset.pinned = "false"; const first = rail.children[0] as HTMLElement; setActive(Math.min(films.length - 1, Math.round(rail.scrollLeft / ((first?.offsetWidth || 1) + 30)))); return; }
      const travel = Math.max(0, rail.scrollWidth - el.clientWidth);
      el.dataset.pinned = "true";
      el.style.height = `${innerHeight + travel}px`;
      const offset = Math.min(travel, Math.max(0, -el.getBoundingClientRect().top));
      rail.style.transform = `translate3d(${-offset}px,0,0)`;
      setActive(Math.min(films.length - 1, Math.round(offset / (travel || 1) * (films.length - 1))));
    };
    const update = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const resize = new ResizeObserver(update); resize.observe(el); resize.observe(rail);
    rail.addEventListener("scroll", update, {passive:true});
    addEventListener("scroll", update, {passive:true}); addEventListener("resize", update); media.addEventListener("change", update); paint();
    return () => { cancelAnimationFrame(frame); rail.removeEventListener("scroll",update); resize.disconnect(); removeEventListener("scroll",update); removeEventListener("resize",update); media.removeEventListener("change",update); };
  }, []);
  const goTo = (index: number) => {
    const el = section.current!, rail = track.current!;
    if (el.dataset.pinned === "true") {
      const travel = rail.scrollWidth - el.clientWidth;
      window.scrollTo({top:scrollY + el.getBoundingClientRect().top + travel * index / (films.length - 1), behavior:"smooth"});
    } else rail.children[index]?.scrollIntoView({block:"nearest",inline:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
    setActive(index);
  };
  return <section ref={section} className="scroll-portfolio" id="selected-work" aria-label="Explore editing collections"><div className="scroll-portfolio-sticky"><div className="scroll-portfolio-heading"><div><span className="eyebrow">THE COLLECTIONS</span><h2>Find your next story.</h2></div><a className="text-link" href="/portfolio">All portfolios ↗</a></div><div className="scroll-portfolio-window"><div ref={track} className="scroll-portfolio-track">{films.map((film, i) => <article className="scroll-film" key={film.slug} onFocus={() => {if (section.current?.dataset.pinned === "true" && active !== i) goTo(i);}}><div className="scroll-film-image"><Image src={`/images/${film.image}.jpg`} alt={`${film.category} — illustrative concept`} fill sizes="(max-width:900px) 85vw, 76vw" /><div className="scroll-film-overlay" /><div className="scroll-film-copy"><span>{String(i+1).padStart(2,"0")} / {film.category}</span><h3>{film.title}</h3><a href={`/portfolio#${film.slug}`} className="button">Explore collection ↗</a></div><VideoButton title={`Watch ${film.category}`} src={projectVideos[`${film.slug}/${film.key}`]} className="scroll-film-play"><span aria-hidden="true">▶</span></VideoButton></div><span className="scroll-film-note">Concept imagery · Project films coming soon</span></article>)}</div></div><div className="scroll-portfolio-bottom"><span>Scroll to explore <span aria-hidden="true">→</span></span><nav aria-label="Choose collection">{films.map((film,i)=><button key={film.slug} aria-label={`Show ${film.category}`} aria-current={active === i ? "true" : undefined} onClick={()=>goTo(i)}>{String(i+1).padStart(2,"0")}</button>)}</nav></div></div></section>;
}
