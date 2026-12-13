"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CHAPTERS, PHOTOS, type Photo } from "@/lib/data";
import { photoThumb, photoFull } from "@/lib/media";

/**
 * Photography — "The Darkroom".
 * Momentum drag rail (pointer events + rAF), chapter filters, lightbox viewer.
 */
export default function Photography() {
  const [chapter, setChapter] = useState<string>("ALL");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const photos = useMemo<Photo[]>(
    () => (chapter === "ALL" ? PHOTOS : PHOTOS.filter((p) => p.chapter === chapter)),
    [chapter]
  );

  /* ------------------------- drag physics ------------------------- */
  useEffect(() => {
    const wrap = wrapRef.current!;
    const rail = railRef.current!;

    let x = 0;
    let vx = 0;
    let dragging = false;
    let lastX = 0;
    let wrapW = 0;
    let raf = 0;
    let idle = true;

    const clamp = (v: number) => {
      const min = Math.min(0, wrapW - rail.scrollWidth);
      return Math.max(v, min);
    };

    const measure = () => {
      wrapW = wrap.clientWidth;
      x = clamp(x);
    };
    measure();
    window.addEventListener("resize", measure);

    const onDown = (e: PointerEvent) => {
      dragging = true;
      idle = false;
      lastX = e.clientX;
      vx = 0;
      wrap.classList.add("grabbing");
      wrap.setPointerCapture?.(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      x = clamp(x + dx);
      vx = dx;
    };

    const onUp = () => {
      dragging = false;
      wrap.classList.remove("grabbing");
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!dragging) {
        // momentum then slow idle drift
        x = clamp(x + vx);
        vx *= 0.94;
        if (Math.abs(vx) < 0.12) {
          vx = 0;
          if (idle) x = clamp(x - 0.25);
        }
      }
      rail.style.transform = `translate3d(${x}px, 0, 0)`;
    };
    raf = requestAnimationFrame(loop);

    const stopIdle = () => { idle = false; };
    wrap.addEventListener("pointerdown", stopIdle, { once: true });

    wrap.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      wrap.removeEventListener("pointerdown", onDown);
      wrap.removeEventListener("pointerdown", stopIdle);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  /* re-measure when the photo set changes */
  useEffect(() => {
    const ev = new Event("resize");
    window.dispatchEvent(ev);
  }, [chapter]);

  /* --------------------------- lightbox --------------------------- */
  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (d: number) => setLightbox((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, close, step]);

  const current = lightbox !== null ? photos[lightbox] : null;

  return (
    <section className="section" id="darkroom" style={{ paddingLeft: 0, paddingRight: 0 }}>
      <div style={{ padding: "0 var(--gutter)" }}>
        <div className="section-head rv">
          <span className="mono section-no">02 / THE DARKROOM</span>
          <h2 className="h-display section-title">Photographic<br />Evidence</h2>
          <p className="section-sub">
            SOOC street nights, wildlife patience, culinary styling and urban geometry —
            drag through the contact sheet.
          </p>
        </div>

        <div className="chapters rv" role="tablist" aria-label="Photo chapters">
          {CHAPTERS.map((c) => (
            <button
              key={c.id}
              className={`chip${chapter === c.id ? " active" : ""}`}
              onClick={() => setChapter(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="drag-rail-wrap rv"
        ref={wrapRef}
        data-cursor-label="DRAG"
        role="list"
        aria-label="Photography gallery — drag to browse"
      >
        <div className="drag-rail" ref={railRef} key={chapter}>
          {photos.map((p, i) => (
            <article
              className={`ph-card${p.span === "tall" ? " tall" : ""}`}
              key={p.slug}
              role="listitem"
              onClick={() => setLightbox(i)}
              data-cursor-label="VIEW"
            >
              <div className="ph-frame" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
                <img
                  src={photoThumb(p.slug)}
                  alt={`${p.title} — ${p.place}`}
                  loading="lazy"
                  draggable={false}
                />
                <span className="scan" aria-hidden="true" />
              </div>
              <div className="ph-meta">
                <span className="ph-title">{p.title}</span>
                <span className={`ph-kind${p.kind === "SOOC" ? " sooc" : ""}`}>{p.kind}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="drag-hint rv" style={{ padding: "0 var(--gutter)", marginTop: "2rem" }}>
        <span className="mono">← DRAG</span>
        <span className="line" aria-hidden="true" />
        <span className="mono">{photos.length} FRAMES / {chapter === "ALL" ? "FULL ARCHIVE" : chapter}</span>
        <span className="line" aria-hidden="true" />
        <span className="mono">CLICK = VIEW</span>
      </div>

      {/* lightbox */}
      <div
        className={`lightbox${lightbox !== null ? " open" : ""}`}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        role="dialog"
        aria-modal="true"
        aria-label="Photo viewer"
      >
        {current && (
          <>
            <button className="lb-close" onClick={close}>ESC / CLOSE</button>
            <figure className="lb-figure">
              <img
                src={photoFull(current.slug)}
                alt={`${current.title} — ${current.place}`}
                onClick={(e) => e.stopPropagation()}
              />
              <figcaption className="lb-bar" onClick={(e) => e.stopPropagation()}>
                <div>
                  <div className="ph-title" style={{ fontSize: "1.05rem" }}>{current.title}</div>
                  <span className="mono" style={{ display: "block", marginTop: "0.35rem" }}>
                    {current.place} — {current.year} · {current.kind} · {current.chapter}
                  </span>
                </div>
                <div className="lb-nav">
                  <button className="lb-btn" onClick={() => step(-1)}>← PREV</button>
                  <span className="mono" style={{ alignSelf: "center" }}>
                    {String((lightbox ?? 0) + 1).padStart(2, "0")}/{String(photos.length).padStart(2, "0")}
                  </span>
                  <button className="lb-btn" onClick={() => step(1)}>NEXT →</button>
                </div>
              </figcaption>
            </figure>
          </>
        )}
      </div>
    </section>
  );
}
