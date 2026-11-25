import type { CSSProperties } from "react";

// Fixed scattered origins keep the reveal varied, but repeatable when scrolling back.
const revealOrigins = [
  [100, 292, .08], [244, 407, .22], // E
  [358, 404, .02], [470, 290, .18], // D
  [585, 325, .12], [596, 411, .25], // I
  [713, 360, 0], [832, 290, .2], // F
  [941, 300, .16], [1068, 410, .04], // X
  [195, 520, .17], [332, 510, .05], [465, 520, .23],
  [600, 510, .11], [735, 520, .02], [870, 510, .21], [1004, 520, .09],
];

export function HeroBrandReveal() {
  return (
    <svg className="hero-brand-reveal" viewBox="0 0 1200 800" aria-hidden="true" focusable="false">
      <defs>
        <mask id="hero-outline-reveal" maskUnits="userSpaceOnUse" x="50" y="250" width="1100" height="320">
          {revealOrigins.map(([x, y, delay], index) => (
            <circle key={index} className="hero-outline-origin" cx={x} cy={y} r="170" fill="white"
              style={{ "--origin-delay": delay, "--origin-speed": 1 / (1 - delay) } as CSSProperties} />
          ))}
        </mask>
        {/* The supplied transparent wordmark also defines the video reveal mask. */}
        <g id="hero-wordmark">
          <svg x="75" y="270" width="1050" height="276" viewBox="0 0 3682 900" overflow="hidden">
            <image href="/brand/edifx-wordmark-black.svg" width="3682" height="900" />
          </svg>
        </g>
        <filter id="hero-logo-edge" x="-5%" y="-10%" width="110%" height="120%" colorInterpolationFilters="sRGB">
          <feMorphology in="SourceAlpha" operator="dilate" radius="1.2" result="outer" />
          <feMorphology in="SourceAlpha" operator="erode" radius=".7" result="inner" />
          <feComposite in="outer" in2="inner" operator="out" result="edge" />
          <feGaussianBlur in="edge" stdDeviation=".25" result="smoothEdge" />
          <feFlood floodColor="white" /><feComposite in2="smoothEdge" operator="in" />
        </filter>
        <linearGradient id="hero-brand-wash" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="800">
          <stop offset="0" stopColor="#dae7ef" /><stop offset=".55" stopColor="#f0f3f5" /><stop offset="1" stopColor="white" />
        </linearGradient>
        <mask id="hero-brand-window" x="-3000" y="-3000" width="7200" height="6800" maskUnits="userSpaceOnUse" style={{ maskType: "luminance" }}>
          <rect x="-3000" y="-3000" width="7200" height="6800" fill="white" />
          <use href="#hero-wordmark" className="hero-logo-transform" />
        </mask>
      </defs>
      <g className="hero-brand-fill" mask="url(#hero-brand-window)"><rect x="-3000" y="-3000" width="7200" height="6800" fill="url(#hero-brand-wash)" /></g>
      <g className="hero-logo-transform">
        <use href="#hero-wordmark" className="hero-logo-ink" />
        <g mask="url(#hero-outline-reveal)">
          <use href="#hero-wordmark" className="hero-logo-outline" filter="url(#hero-logo-edge)" />
        </g>
      </g>
    </svg>
  );
}
