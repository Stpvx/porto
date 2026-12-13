"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";
import Reveal from "@/components/Reveal";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Photography from "@/components/Photography";
import Vault from "@/components/Vault";
import Films from "@/components/Films";
import Ledger from "@/components/Ledger";
import Contact from "@/components/Contact";

// the shader scene is browser-only
const HeroSafe = dynamic(() => import("@/components/Hero"), { ssr: false });

export default function Page() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <SmoothScroll />
      <Reveal />
      <Nav />

      <div className="blueprint-bg" aria-hidden="true" />

      <main>
        <HeroSafe ready={ready} />
        <Marquee />
        <About />
        <Photography />
        <Vault />
        <Films />
        <Ledger />
        <Contact />
      </main>
    </>
  );
}
