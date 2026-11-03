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
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const height = document.documentElement.scrollHeight - innerHeight;
        const hero = document.querySelector<HTMLElement>(".hero");
        if (hero) hero.style.setProperty("--hero-travel", media.matches ? "0px" : `${Math.min(scrollY * .18, 140)}px`);
        if (progress.current)
          progress.current.style.transform = `scaleX(${height > 0 ? scrollY / height : 0})`;
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer?.disconnect();
      animations.forEach((a) => a.cancel());
      media.removeEventListener("change", setup);
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="reading-progress" ref={progress} aria-hidden="true" />;
}
