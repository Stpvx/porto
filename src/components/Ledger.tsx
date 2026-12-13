"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CERTS, CERT_TYPES, type Cert } from "@/lib/data";

/**
 * Ledger — verified certificate timeline.
 * Scroll-linked line fill + type filters. Every entry was OCR-verified from the archive.
 */
export default function Ledger() {
  const [type, setType] = useState<string>("ALL");
  const listRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  const rows = useMemo<Cert[]>(
    () => (type === "ALL" ? CERTS : CERTS.filter((c) => c.type === type)),
    [type]
  );

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const list = listRef.current;
      const fill = fillRef.current;
      if (!list || !fill) return;
      const r = list.getBoundingClientRect();
      const center = window.innerHeight * 0.62;
      const p = Math.min(Math.max((center - r.top) / r.height, 0), 1);
      fill.style.setProperty("--p", String(p));
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="section" id="ledger">
      <div className="section-head rv">
        <span className="mono section-no">05 / THE LEDGER</span>
        <h2 className="h-display section-title">Verified<br />Record</h2>
        <p className="section-sub">
          25 certificates, awards and merits read straight off the wall — from IBM and
          Kaggle to the Embassy of Ireland.
        </p>
      </div>

      <div className="ledger-filters rv">
        <div className="chapters">
          {CERT_TYPES.map((t) => (
            <button
              key={t.id}
              className={`chip${type === t.id ? " active" : ""}`}
              onClick={() => setType(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="ledger-list rv" ref={listRef} key={type}>
        <div className="ledger-line" aria-hidden="true">
          <i className="fill" ref={fillRef} style={{ display: "block", width: "100%" }} />
        </div>

        {rows.map((c) => (
          <div className={`ledger-row${c.highlight ? " hl" : ""}`} key={`${c.date}-${c.title}`}>
            <span className="ledger-year">{c.date}</span>
            <span className="node" aria-hidden="true" />
            <div className="ledger-main">
              <h3 className="ledger-title">{c.title}</h3>
              <p className="ledger-issuer">{c.issuer}</p>
              {c.note && <p className="ledger-note">{c.note}</p>}
            </div>
            <span className="ledger-type">{c.type}</span>
          </div>
        ))}
      </div>

      <p className="mono rv" style={{ marginTop: "2rem", color: "var(--faint)" }}>
        SOURCE — LINKEDIN PROFILE + ARCHIVE “BERKAS PORTOFOLIO” · ALL ENTRIES VERIFIED
      </p>
    </section>
  );
}
