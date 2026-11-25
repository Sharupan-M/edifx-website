"use client";
import { Icon } from "@/components/ui/icon";
import { steps } from "@/lib/content";
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

export function ProcessSteps() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    element.dataset.animate = "true";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.visible = "true";
      observer.disconnect();
    }, { threshold: .15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={root} className="process-grid process-sequence">{steps.map((step, i) =>
    <article className="process-card process-sequence-step" key={step.title} style={{ "--step": i } as CSSProperties}>
      <div className="process-top"><span>0{i + 1}</span></div>
      <h3>{step.title}</h3><span className="process-step-icon"><Icon name={step.icon} /></span><p>{step.description}</p>
    </article>
  )}</div>;
}
