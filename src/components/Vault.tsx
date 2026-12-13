"use client";

import { APPAREL, EXTRA_LOGOS, PROJECTS } from "@/lib/data";
import { designImg } from "@/lib/media";

/**
 * Design — "The Vault".
 * Featured project dossiers + two opposing apparel/logo conveyor rails.
 */
export default function Vault() {
  return (
    <section className="section" id="vault">
      <div className="section-head rv">
        <span className="mono section-no">03 / THE VAULT</span>
        <h2 className="h-display section-title">Design<br />Dossiers</h2>
        <p className="section-sub">
          Identity systems, film key art and streetwear branding — work that left the
          hard drive and went public.
        </p>
      </div>

      <div className="vault-projects">
        {PROJECTS.map((p, i) => (
          <article
            className={`vault-item rv${i % 2 === 1 ? " flip" : ""}`}
            key={p.slug}
            data-cursor-label="VIEW"
          >
            <div className="vault-media">
              <span className="grid-checker" aria-hidden="true" />
              <span className="idx">{p.index}</span>
              <img
                src={designImg(p.slug)}
                alt={`${p.title} — ${p.subtitle}`}
                loading="lazy"
              />
            </div>

            <div className="vault-info">
              <span className="mono vault-kind">{p.index} — {p.kind}</span>
              <h3 className="h-display vault-title">{p.title}</h3>
              <p className="vault-sub">{p.subtitle}</p>
              <p className="vault-desc">{p.desc}</p>

              <div className="vault-meta">
                <span className="mono" style={{ color: "var(--faint)" }}>YEAR</span>
                <span className="mono" style={{ color: "var(--text)" }}>{p.year}</span>
                <span className="mono" style={{ color: "var(--faint)" }}>CLIENT</span>
                <span className="mono" style={{ color: "var(--text)" }}>{p.client}</span>
              </div>

              <div className="vault-tags">
                {p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* conveyor — apparel */}
      <div className="apparel-zone">
        <div className="zone-head rv">
          <span className="mono" style={{ color: "var(--amber)" }}>APPAREL LINE — NTAPZUP RUNS</span>
          <span className="mono">HOVER TO HALT THE BELT</span>
        </div>
        <div className="apparel-rail rv" data-cursor-label="HOVER">
          <div className="apparel-track">
            {[...APPAREL, ...APPAREL].map((a, i) => (
              <div className="ap-card" key={`ap-${i}`}>
                <div className={`ap-frame${a.slug.startsWith("shopee") ? " cover" : ""}`}>
                  <img src={designImg(a.slug)} alt={a.label} loading="lazy" draggable={false} />
                </div>
                <span className="ap-label">{a.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="zone-head rv" style={{ marginTop: "2.4rem" }}>
          <span className="mono" style={{ color: "var(--amber)" }}>EMBLEM DECK — LOGO WORKS</span>
          <span className="mono">06 STAMPS / REVERSE FEED</span>
        </div>
        <div className="apparel-rail rev rv">
          <div className="apparel-track">
            {[...EXTRA_LOGOS, ...EXTRA_LOGOS].map((a, i) => (
              <div className="ap-card" key={`lg-${i}`}>
                <div className={`ap-frame${a.ext === "jpg" ? " cover" : ""}`}>
                  <img src={designImg(a.slug)} alt={a.label} loading="lazy" draggable={false} />
                </div>
                <span className="ap-label">{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
