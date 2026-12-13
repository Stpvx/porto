"use client";

import { useEffect, useState } from "react";
import { FILMS, type Film } from "@/lib/data";
import { filmEmbed, filmPoster } from "@/lib/media";

/**
 * Films — "The Cut".
 * Poster grid; posters and players stream straight from Google Drive.
 * Click opens the Drive-embedded player (sound + controls).
 */
function FilmCard({ film, onOpen }: { film: Film; onOpen: (f: Film) => void }) {
  return (
    <article
      className={`film-card rv ${film.span}`}
      data-cursor-label="PLAY"
      onClick={() => onOpen(film)}
    >
      <div className={`film-frame ${film.ratio}`}>
        <img src={filmPoster(film.slug)} alt={film.title} loading="lazy" draggable={false} />
        <span className="film-badge">{film.year}</span>
        <span className="film-dur mono">{film.duration}</span>
        <div className="film-play" aria-hidden="true">
          <span className="disc"><span className="tri" /></span>
        </div>
      </div>
      <div className="film-meta">
        <div>
          <h3 className="film-title">{film.title}</h3>
          <p style={{ color: "var(--dim)", fontSize: "0.8rem", margin: "0.25rem 0 0" }}>{film.desc}</p>
        </div>
        <span className="mono film-role" style={{ whiteSpace: "nowrap" }}>{film.role}</span>
      </div>
    </article>
  );
}

export default function Films() {
  const [openFilm, setOpenFilm] = useState<Film | null>(null);

  useEffect(() => {
    if (!openFilm) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenFilm(null); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [openFilm]);

  return (
    <section className="section" id="cut">
      <div className="section-head rv">
        <span className="mono section-no">04 / THE CUT</span>
        <h2 className="h-display section-title">Motion<br />Reel</h2>
        <p className="section-sub">
          Streetwear launch films, stop-motion tabletop, a national TikTok edit and a
          Backrooms nightmare — click for sound.
        </p>
      </div>

      <div className="films-grid">
        {FILMS.map((f) => (
          <FilmCard key={f.slug} film={f} onOpen={setOpenFilm} />
        ))}
      </div>

      <div
        className={`film-modal${openFilm ? " open" : ""}`}
        onClick={(e) => { if (e.target === e.currentTarget) setOpenFilm(null); }}
        role="dialog"
        aria-modal="true"
        aria-label="Video player"
      >
        {openFilm && (
          <div className="fm-inner">
            <div className={`fm-video${openFilm.ratio === "port" ? " portrait" : ""}`}>
              <iframe
                src={filmEmbed(openFilm.slug)}
                title={openFilm.title}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>
            <div className="fm-bar">
              <div>
                <h3 className="film-title" style={{ fontSize: "1.1rem" }}>{openFilm.title}</h3>
                <span className="mono" style={{ display: "block", marginTop: "0.4rem" }}>
                  {openFilm.role} — {openFilm.year} — {openFilm.duration}
                </span>
              </div>
              <button className="lb-close" style={{ position: "static" }} onClick={() => setOpenFilm(null)}>
                CLOSE
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
