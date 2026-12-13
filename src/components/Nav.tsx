"use client";

import { useEffect, useState } from "react";
import { IDENTITY } from "@/lib/data";

const LINKS = [
  { id: "#operator", no: "01", label: "Operator" },
  { id: "#darkroom", no: "02", label: "Darkroom" },
  { id: "#vault", no: "03", label: "Vault" },
  { id: "#cut", no: "04", label: "Films" },
  { id: "#ledger", no: "05", label: "Ledger" },
];

function goto(id: string) {
  window.dispatchEvent(new CustomEvent("sjo:goto", { detail: id }));
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = [...LINKS.map((l) => l.id.slice(1)), "transmission"];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-38% 0px -52% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const click = (id: string) => {
    setOpen(false);
    setTimeout(() => goto(id), open ? 260 : 0);
  };

  return (
    <>
      <div className="progress-bar" style={{ width: `${progress * 100}%` }} aria-hidden="true" />
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <a href="#" className="nav-logo" onClick={(e) => { e.preventDefault(); goto("#top"); }}>
          SJO<span className="tag">PORTFOLIO&nbsp;©26</span>
        </a>

        <div className="nav-links">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={l.id}
              className={`nav-link${active === l.id ? " active" : ""}`}
              onClick={(e) => { e.preventDefault(); click(l.id); }}
            >
              <span className="no">{l.no}</span>
              {l.label}
            </a>
          ))}
        </div>

        <a href={`mailto:${IDENTITY.email}`} className="nav-cta">
          <i className="fill" aria-hidden="true" />
          <span>LET&apos;S TALK</span>
        </a>

        <button
          className={`burger${open ? " open" : ""}`}
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </nav>

      <div className={`mobile-menu${open ? " open" : ""}`} aria-hidden={!open}>
        {LINKS.map((l, i) => (
          <a
            key={l.id}
            href={l.id}
            style={{ transitionDelay: `${0.06 * i + 0.1}s` }}
            onClick={(e) => { e.preventDefault(); click(l.id); }}
          >
            <span className="no">{l.no}</span>
            {l.label}
          </a>
        ))}
        <a
          href="#transmission"
          style={{ transitionDelay: `${0.06 * LINKS.length + 0.1}s` }}
          onClick={(e) => { e.preventDefault(); click("#transmission"); }}
        >
          <span className="no">06</span>
          Transmission
        </a>
        <a
          href={`mailto:${IDENTITY.email}`}
          style={{ transitionDelay: `${0.06 * (LINKS.length + 1) + 0.1}s`, color: "var(--amber)" }}
        >
          <span className="no">→</span>
          {IDENTITY.email}
        </a>
      </div>
    </>
  );
}
