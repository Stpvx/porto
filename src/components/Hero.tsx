"use client";

import { useEffect, useState } from "react";
import BlueprintCanvas from "./BlueprintCanvas";
import { IDENTITY } from "@/lib/data";

export default function Hero({ ready }: { ready: boolean }) {
  const [y, setY] = useState(0);
  const [vh, setVh] = useState(0);

  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    const onResize = () => setVh(window.innerHeight);
    onScroll();
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // parallax + fade on scroll
  const p = Math.min(y / (vh || 1), 1);

  return (
    <header className="hero" id="top" style={{ opacity: 1 - p * 0.9 }}>
      <BlueprintCanvas intro={ready} />

      <div className="hero-frame" aria-hidden="true">
        <i className="hero-corner tl" /><i className="hero-corner tr" />
        <i className="hero-corner bl" /><i className="hero-corner br" />
      </div>

      <div className="hero-hud mono">
        <div className="cell">
          <b>SYS.01 — VISUAL ENGINE</b>
          <span>GLSL / WEBGL2 / 60FPS</span>
        </div>
        <div className="cell">
          <b>{IDENTITY.coords}</b>
          <span>UTC+8 — JAKARTA</span>
        </div>
        <div className="cell right">
          <b>ARCHIVE v1.0</b>
          <span>PHOTO / DESIGN / FILM / DATA</span>
        </div>
      </div>

      <div className="hero-content" style={{ transform: `translateY(${p * 90}px)` }}>
        <div className="hero-kicker mono">
          <span className="dot" aria-hidden="true" />
          <span>PORTFOLIO — {new Date().getFullYear()}</span>
          <span style={{ color: "var(--faint)" }}>|</span>
          <span style={{ color: "var(--text)" }}>{IDENTITY.role.toUpperCase()}</span>
        </div>

        <h1 className={`hero-name h-display${ready ? " in" : ""}`}>
          <span className="ln"><span style={{ ["--d" as string]: "0.05s" }}>Stephen</span></span>
          <span className="ln"><span style={{ ["--d" as string]: "0.14s" }}>Jonathan</span></span>
          <span className="ln accent"><span style={{ ["--d" as string]: "0.23s" }}>Onggowarsito</span></span>
        </h1>

        <div className="hero-foot">
          <p className="hero-scroll mono">
            <span className="arrow">↓</span>
            <span>SCROLL TO ENTER THE ARCHIVE</span>
          </p>
          <p className="mono" style={{ textAlign: "right", lineHeight: 1.9 }}>
            ISB UNDERGRADUATE · STUDENT MENTOR<br />
            UNIVERSITAS CITRA SURABAYA
          </p>
        </div>
      </div>
    </header>
  );
}
