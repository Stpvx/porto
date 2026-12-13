"use client";

import { useEffect, useState } from "react";
import { IDENTITY } from "@/lib/data";

function useClock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: IDENTITY.timezone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Contact() {
  const time = useClock();

  return (
    <footer className="contact" id="transmission">
      <div className="section-head rv">
        <span className="mono section-no">06 / TRANSMISSION</span>
        <span className="mono" style={{ marginLeft: "auto", color: "var(--faint)" }}>
          AVAILABLE — {IDENTITY.location.toUpperCase()}
        </span>
      </div>

      <h2 className="contact-big h-display word-reveal rv">
        <span className="ln"><span>Have a project</span></span>
        <span className="ln"><span>that needs <span className="amber">an operator?</span></span></span>
        <span className="ln"><span className="outline">Let&apos;s talk.</span></span>
      </h2>

      <div className="contact-actions rv">
        <a className="big-btn" href={`mailto:${IDENTITY.email}`}>
          <i className="fill" aria-hidden="true" />
          <span>{IDENTITY.email}</span>
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </a>
        <a className="big-btn" href={IDENTITY.linkedin} target="_blank" rel="noreferrer">
          <i className="fill" aria-hidden="true" />
          <span>LINKEDIN — FULL RECORD</span>
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </a>
      </div>

      <div className="contact-foot rv">
        <div className="foot-brand">
          <span className="big">{IDENTITY.name}</span>
          <span className="mono">{IDENTITY.role} — {IDENTITY.coords}</span>
          <span className="mono" style={{ color: "var(--faint)" }}>
            BUILT WITH NEXT.JS / THREE.JS / GSAP — NO TEMPLATES
          </span>
        </div>

        <div className="foot-cols">
          <div className="foot-col mono">
            <span style={{ color: "var(--faint)" }}>INDEX</span>
            <a href="#operator" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("sjo:goto", { detail: "#operator" })); }}>01 — Operator</a>
            <a href="#darkroom" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("sjo:goto", { detail: "#darkroom" })); }}>02 — Darkroom</a>
            <a href="#vault" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("sjo:goto", { detail: "#vault" })); }}>03 — Vault</a>
            <a href="#cut" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("sjo:goto", { detail: "#cut" })); }}>04 — Films</a>
            <a href="#ledger" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("sjo:goto", { detail: "#ledger" })); }}>05 — Ledger</a>
          </div>

          <div className="foot-col mono">
            <span style={{ color: "var(--faint)" }}>PROTOCOL</span>
            <a href={`mailto:${IDENTITY.email}`}>EMAIL UPLINK</a>
            <a href={IDENTITY.linkedin} target="_blank" rel="noreferrer">LINKEDIN</a>
            <a href="#top" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("sjo:goto", { detail: "#top" })); }}>BACK TO TOP ↑</a>
          </div>

          <div className="foot-col mono">
            <span style={{ color: "var(--faint)" }}>LOCAL TIME</span>
            <span className="clock">{time} WIB</span>
            <span style={{ color: "var(--faint)" }}>© {new Date().getFullYear()} — ALL FRAMES OWNED</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
