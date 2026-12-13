"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * SmoothScroll — Lenis tied into GSAP's ticker + ScrollTrigger.
 * Also exposes `sjo:goto` (CustomEvent, detail = selector) for nav links.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const rafFn = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(rafFn);
    gsap.ticker.lagSmoothing(0);

    const onGoto = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) lenis.scrollTo(detail, { offset: -20, duration: 1.4 });
    };
    window.addEventListener("sjo:goto", onGoto);

    return () => {
      window.removeEventListener("sjo:goto", onGoto);
      gsap.ticker.remove(rafFn);
      lenis.destroy();
    };
  }, []);

  return null;
}
