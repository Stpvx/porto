"use client";

import { useEffect } from "react";

/**
 * Reveal — one global IntersectionObserver that flips `.rv` / `.word-reveal`
 * elements into view. Re-scans when the DOM mutates (filters, lightbox, etc.)
 */
export default function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    const scan = () => {
      document.querySelectorAll(".rv:not(.in), .word-reveal:not(.in)").forEach((el) => io.observe(el));
    };

    scan();
    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
