"use client";

import { MARQUEE } from "@/lib/data";

/**
 * Marquee — discipline ticker between hero and about.
 * Content duplicated for a seamless CSS loop.
 */
export default function Marquee() {
  const items = [...MARQUEE, ...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        {items.map((m, i) => (
          <span className="marquee-item" key={i}>
            {m} <span className="st">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
