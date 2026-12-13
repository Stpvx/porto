"use client";

import { ABOUT_FACTS, ABOUT_PARA, ABOUT_TICKET, STATS } from "@/lib/data";
import { profileImg } from "@/lib/media";
import { useEffect, useRef, useState } from "react";

function StatCell({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const t0 = performance.now();
        const dur = 1600;
        const step = (t: number) => {
          const p = Math.min((t - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setN(Math.round(eased * value));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [value]);

  return (
    <div className="stat-cell" ref={ref}>
      <div className="stat-value">
        {n}
        <span className="sfx">{suffix}</span>
      </div>
      <span className="mono">{label}</span>
    </div>
  );
}

export default function About() {
  return (
    <section className="section" id="operator">
      <div className="section-head rv">
        <span className="mono section-no">01 / THE OPERATOR</span>
        <h2 className="h-display section-title">Operator<br />Profile</h2>
        <p className="section-sub">
          Creative Technologist from Surabaya — identity, headline and record verified via LinkedIn;
          archive opened from the vault.
        </p>
      </div>

      <div className="about-grid">
        <figure className="portrait-frame rv" data-cursor-label="SUBJECT">
          <i className="corner c-tl" /><i className="corner c-tr" />
          <i className="corner c-bl" /><i className="corner c-br" />

          <span className="portrait-anno" style={{ top: "7%", left: "5%" }}>
            CAM.A — 35MM
          </span>
          <span className="portrait-anno" style={{ bottom: "13%", right: "7%" }}>
            AI/PHOTO HYBRID
          </span>

          <img
            src={profileImg("portrait-gemini")}
            alt="Portrait of Stephen Jonathan Onggowarsito at a night market"
            loading="lazy"
          />
          <figcaption className="portrait-caption mono">
            <span>FIG.01 — SELF PORTRAIT</span>
            <span>NIGHT MARKET, SURABAYA</span>
          </figcaption>
        </figure>

        <div>
          <p className="about-statement word-reveal rv">
            {[
              <>I photograph <span className="hl">nights</span>,</>,
              <>design identities a province wears,</>,
              <>and cut <span className="hl">films</span> for the feed.</>,
            ].map((line, i) => (
              <span className="ln" key={i}>
                <span style={{ ["--i" as string]: i }}>{line}</span>
              </span>
            ))}
          </p>

          <p className="about-para rv">{ABOUT_PARA}</p>

          <div className="about-facts rv">
            {ABOUT_FACTS.map((f) => (
              <div className="about-fact" key={f.label}>
                <span className="mono">{f.label}</span>
                <ul>
                  {f.lines.map((l) => <li key={l}>{l}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="portrait-caption mono rv" style={{ marginTop: "1.6rem", display: "flex", gap: "1.6rem", flexWrap: "wrap" }}>
            {ABOUT_TICKET.map((t) => (
              <span key={t.k}><b style={{ color: "var(--faint)" }}>{t.k}</b> — {t.v}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="stats-row rv">
        {STATS.map((s) => (
          <StatCell key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
