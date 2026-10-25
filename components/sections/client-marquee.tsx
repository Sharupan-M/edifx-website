"use client";
import { useState } from "react";
const brands = [
  "NORTHLINE",
  "FORMA",
  "ESTATE & CO.",
  "FRAMEWORK",
  "MONO STUDIO",
  "ALTITUDE",
];
export function ClientMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      className="client-section"
      aria-label="Sample client logo concepts"
    >
      <div className="client-strip-label">
        <span>SAMPLE CLIENT LOGOS · FOR PREVIEW ONLY</span>
        <button onClick={() => setPaused(!paused)} aria-pressed={paused}>
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </div>
      <div className={`client-marquee ${paused ? "is-paused" : ""}`}>
        <div className="client-train">
          {[0, 1].map((copy) => (
            <div
              className="client-train-group"
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
            >
              {brands.map((brand, i) => (
                <span className={`sample-logo sample-logo-${i}`} key={brand}>
                  <span className="sample-logo-symbol" aria-hidden="true">
                    {["◩", "✳", "⌂", "▥", "●", "△"][i]}
                  </span>
                  {brand}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
