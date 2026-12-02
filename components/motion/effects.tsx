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
    const why = hero?.querySelector<HTMLElement>(".hero-why");
    const copy = hero?.querySelector<HTMLElement>(".hero-content");
    let lastHeroProgress = -1;
    let lastReducedMotion = media.matches;
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const height = document.documentElement.scrollHeight - innerHeight;
        // Read geometry before changing styles to avoid repeated forced layouts.
        const layerBounds = layers.map(el => el.getBoundingClientRect());
        const inkBounds = ink.map(el => el.getBoundingClientRect());
        if (hero && heroScroll) {
          const distance = Math.max(1, heroScroll.offsetHeight - innerHeight);
          const fraction = media.matches ? 0 : Math.max(0, Math.min(1, -heroScroll.getBoundingClientRect().top / distance));
          if (fraction !== lastHeroProgress || media.matches !== lastReducedMotion) {
            lastReducedMotion = media.matches;
            lastHeroProgress = fraction;
            hero.style.setProperty("--hero-progress", String(fraction));
            const phase = (start: number, end: number) => {
              const t = Math.max(0, Math.min(1, (fraction - start) / (end - start)));
              return t * t * (3 - 2 * t);
            };
            hero.style.setProperty("--brand-intro", String(phase(.12, .28)));
            hero.style.setProperty("--brand-fill", String(phase(.3, .62)));
            hero.style.setProperty("--brand-trace", String(phase(.12, .4)));
            hero.style.setProperty("--hero-copy-opacity", String(1 - phase(.02, .22)));
            const whyProgress = media.matches ? 1 : phase(.65, .94);
            hero.style.setProperty("--why-progress", String(whyProgress));
            hero.dataset.whyVisible = String(whyProgress > 0);
            if (why) why.inert = whyProgress === 0;
            if (copy) copy.inert = !media.matches && fraction >= .22;
          }
        }
        layers.forEach((el, index) => {
          const rect = layerBounds[index];
          const shift = media.matches ? 0 : Math.max(-90, Math.min(90, (innerHeight / 2 - rect.top - rect.height / 2) * Number(el.dataset.parallax)));
          el.style.setProperty("--layer-y", `${shift}px`);
        });
        ink.forEach((el, index) => {
          const rect = inkBounds[index];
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
    // The introduction lives inside a pinned scene, so its DOM position is not
    // its fully revealed scroll position. Resolve this anchor on the timeline.
    const jumpToWhy = () => {
      const why = document.getElementById("why-edifx");
      if (!heroScroll || !why) return;
      const top = media.matches
        ? window.scrollY + why.getBoundingClientRect().top - 90
        : window.scrollY + heroScroll.getBoundingClientRect().top
          + Math.max(0, heroScroll.offsetHeight - innerHeight) * .96;
      window.scrollTo({ top, behavior: "instant" });
      update();
    };
    const followWhy = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash !== "#why-edifx") return;
      event.preventDefault();
      if (location.hash !== url.hash) history.pushState(null, "", url.hash);
      jumpToWhy();
    };
    const followWhyHash = () => { if (location.hash === "#why-edifx") jumpToWhy(); };
    document.addEventListener("click", followWhy);
    window.addEventListener("hashchange", followWhyHash);
    const anchorFrame = requestAnimationFrame(followWhyHash);
    return () => {
      cancelAnimationFrame(anchorFrame);
      document.removeEventListener("click", followWhy);
      window.removeEventListener("hashchange", followWhyHash);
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
