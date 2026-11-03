"use client";
import { useEffect, useRef } from "react";
export function Effects() {
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    const animations: Animation[] = [];
    const seen = new WeakSet<Element>();
    const setup = () => {
      observer?.disconnect();
      animations.forEach((a) => a.cancel());
      if (media.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !seen.has(entry.target)) {
              seen.add(entry.target);
              const el = entry.target as HTMLElement;
              animations.push(
                el.animate(
                  [
                    { opacity: 0, transform: "translateY(48px)" },
                    { opacity: 1, transform: "translateY(0)" },
                  ],
                  {
                    duration: 950,
                    delay: Math.min(Number(el.dataset.delay || 0), 180),
                    easing: "cubic-bezier(.2,.7,.3,1)",
                    fill: "backwards",
                  },
                ),
              );
              observer?.unobserve(el);
            }
          });
        },
        { threshold: 0.08 },
      );
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        if (!seen.has(el)) observer?.observe(el);
      });
    };
    setup();
    media.addEventListener("change", setup);
    const hero = document.querySelector<HTMLElement>(".hero");
    const heroScroll = document.querySelector<HTMLElement>(".hero-scroll");
    const layers = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
    const ink = [...document.querySelectorAll<HTMLElement>("[data-ink]")];
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const height = document.documentElement.scrollHeight - innerHeight;
        if (hero && heroScroll) {
          const distance = Math.max(1, heroScroll.offsetHeight - innerHeight);
          const fraction = media.matches ? 0 : Math.max(0, Math.min(1, -heroScroll.getBoundingClientRect().top / distance));
          hero.style.setProperty("--hero-progress", String(fraction));
        }
        layers.forEach(el => {
          const rect = el.getBoundingClientRect();
          const shift = media.matches ? 0 : Math.max(-90, Math.min(90, (innerHeight / 2 - rect.top - rect.height / 2) * Number(el.dataset.parallax)));
          el.style.setProperty("--layer-y", `${shift}px`);
        });
        ink.forEach(el => {
          const rect = el.getBoundingClientRect();
          const fraction = media.matches ? 1 : Math.max(0, Math.min(1, (innerHeight * .88 - rect.top) / (innerHeight * .5)));
          el.style.setProperty("--ink-progress", `${fraction * 100}%`);
        });
        if (progress.current)
          progress.current.style.transform = `scaleX(${height > 0 ? scrollY / height : 0})`;
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    media.addEventListener("change", update);
    update();
    return () => {
      observer?.disconnect();
      animations.forEach((a) => a.cancel());
      media.removeEventListener("change", setup);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", update);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="reading-progress" ref={progress} aria-hidden="true" />;
}
