"use client";
import { Fragment, useEffect, useRef } from "react";

/** Content stays readable without JavaScript; motion is applied only on entry. */
export function TextReveal({ text }: { text: string }) {
  const root = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = root.current!;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const animations: Animation[] = [];
    let played = false;
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting) || played || preference.matches) return;
      played = true;
      const words = el.querySelectorAll<HTMLElement>(".reveal-word-inner");
      words.forEach((word, index) => animations.push(word.animate([
        { transform: "translateY(110%) rotate(3deg)", opacity: 0 },
        { transform: "translateY(0) rotate(0)", opacity: 1 },
      ], {duration:850, delay:index * Math.min(45, 650 / Math.max(1, words.length - 1)), easing:"cubic-bezier(.16,1,.3,1)", fill:"backwards"})));
      observer.disconnect();
    }, {threshold:.15, rootMargin:"0px 0px -6% 0px"});
    observer.observe(el);
    const stop = () => { if (preference.matches) { animations.forEach(animation => animation.cancel()); observer.disconnect(); } };
    preference.addEventListener("change",stop);
    return () => { observer.disconnect(); animations.forEach(animation=>animation.cancel()); preference.removeEventListener("change",stop); };
  }, [text]);
  return <span ref={root} className="reveal-text" aria-label={text.replace(/\n/g," ")}><span aria-hidden="true">{text.split("\n").map((line,lineIndex)=><Fragment key={lineIndex}>{lineIndex > 0 && <>{" "}<br /></>}{line.split(" ").map((word,index)=><Fragment key={index}>{index > 0 && " "}<span className="reveal-word"><span className="reveal-word-inner">{word}</span></span></Fragment>)}</Fragment>)}</span></span>;
}
