"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Cursor — amber dot + trailing ring.
 * Ring morphs to a labeled disc over elements carrying [data-cursor-label],
 * and enlarges over links / buttons / .ph-card etc.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [coarse, setCoarse] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCoarse(!mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCoarse(!e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (coarse) return;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let visible = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
        rx = x;
        ry = y;
      }

      const t = e.target as HTMLElement | null;
      const el = t?.closest?.("[data-cursor-label], a, button, .ph-card, .film-card, .ap-card, .chip") as HTMLElement | null;
      if (el) {
        const text = el.getAttribute("data-cursor-label") || el.closest("[data-cursor-label]")?.getAttribute("data-cursor-label") || "";
        if (text) {
          label.textContent = text;
          ring.classList.add("is-label");
          ring.classList.remove("is-hover");
        } else {
          ring.classList.add("is-hover");
          ring.classList.remove("is-label");
        }
      } else {
        ring.classList.remove("is-hover", "is-label");
      }
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [coarse]);

  if (coarse) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" style={{ opacity: 0 }} aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" style={{ opacity: 0 }} aria-hidden="true">
        <span ref={labelRef} className="cursor-label" aria-hidden="true" />
      </div>
    </>
  );
}
