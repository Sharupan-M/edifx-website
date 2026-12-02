"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import previews from "@/lib/image-previews.json";

// One observer for the page, rather than a scroll handler for every image.
const pending = new Map<Element, Set<() => void>>();
let observer: IntersectionObserver | undefined;
function watch(element: Element, ready: () => void) {
  if (!('IntersectionObserver' in window)) { ready(); return () => {}; }
  observer ??= new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      pending.get(entry.target)?.forEach(callback => callback());
      pending.delete(entry.target);
      observer?.unobserve(entry.target);
    }
  }, { rootMargin: "1000px 600px", threshold: 0 });
  const callbacks = pending.get(element) ?? new Set<() => void>();
  callbacks.add(ready);
  pending.set(element, callbacks);
  observer.observe(element);
  return () => {
    callbacks.delete(ready);
    if (!callbacks.size) { pending.delete(element); observer?.unobserve(element); }
    if (!pending.size) { observer?.disconnect(); observer = undefined; }
  };
}

export default function ScrollImage({ warm = false, ...props }: ImageProps & { warm?: boolean }) {
  const ref = useRef<HTMLImageElement>(null);
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [fallback, setFallback] = useState(false);
  const source = typeof props.src === 'string' ? props.src : '';
  const preview = (previews as Record<string, string>)[source];
  useEffect(() => {
    const image = ref.current;
    if (!image) return;
    if (image.complete && image.naturalWidth) setLoaded(true);
    return watch(warm ? image.closest("section") ?? image : image, () => setNear(true));
  }, [source, warm]);
  return <Image {...props} ref={ref}
    unoptimized={fallback || props.unoptimized}
    loading={near ? 'eager' : (props.loading ?? 'lazy')}
    fetchPriority={warm && near ? 'high' : props.fetchPriority}
    placeholder={preview ? 'blur' : props.placeholder}
    blurDataURL={preview || props.blurDataURL}
    data-image-ready={loaded ? 'true' : 'false'}
    className={`scroll-image ${props.className || ''}`}
    onLoad={event => { setLoaded(true); props.onLoad?.(event); }}
    onError={event => {
      // If the image optimizer fails, use the already-compressed original.
      if (!fallback) setFallback(true);
      props.onError?.(event);
    }} />;
}
