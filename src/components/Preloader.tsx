"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Preloader — calibration sequence.
 * Counter 0→100, cycling status lines, then the panel lifts away.
 */
const STATUS = [
  "INDEXING ARCHIVE — 221 ASSETS",
  "SYNCING LINKEDIN PROFILE",
  "COMPILING GLSL SHADERS",
  "CALIBRATING OPTICS",
  "ESTABLISHING UPLINK",
];

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState(0);
  const [lifted, setLifted] = useState(false);
  const [gone, setGone] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const t0 = performance.now();
    const DURATION = 2400;
    let raf = 0;

    const tick = (t: number) => {
      const p = Math.min((t - t0) / DURATION, 1);
      // ease-out cubic so it flies then lands
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      setStatus(Math.min(Math.floor(p * STATUS.length), STATUS.length - 1));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else if (!doneRef.current) {
        doneRef.current = true;
        // small beat at 100%, then lift
        setTimeout(() => setLifted(true), 240);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onLifted = () => {
    document.body.style.overflow = "";
    onDone();
    setTimeout(() => setGone(true), 60);
  };

  if (gone) return null;

  const words = ["STEPHEN", "JONATHAN", "OGGOWARSITO"];


  return (
    <div
      className={`preloader${lifted ? " done" : ""}`}
      onTransitionEnd={(e) => {
        if (e.propertyName === "clip-path" && lifted) onLifted();
      }}
      aria-hidden="true"
    >
      <div className="pre-top">
        <span className="mono" style={{ color: "var(--amber)" }}>SJO — PORTFOLIO SYSTEM v1.0</span>
        <span className="mono pre-status">{STATUS[status]}</span>
      </div>

      <div className="pre-center">
        <div className="pre-name revealed">
          {words.map((w, i) => (
            <span className="word" key={i}>
              <span style={{ transitionDelay: `${0.08 * i}s` }}>{w}&nbsp;</span>
            </span>
          ))}
        </div>
        <div className="pre-count">
          {count}
          <span className="pct">%</span>
        </div>
      </div>

      <div className="pre-bottom">
        <div className="pre-bar">
          <div className="fill" style={{ transform: `scaleX(${count / 100})` }} />
        </div>
        <div className="pre-meta mono">
          <span>CREATIVE TECHNOLOGIST</span>
          <span>SURABAYA — 7.25°S / 112.75°E</span>
        </div>
      </div>
    </div>
  );
}
