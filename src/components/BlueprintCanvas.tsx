"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * BlueprintCanvas — fullscreen GLSL quad.
 * A living blueprint: procedural grid + fbm amber energy that follows the cursor.
 * Degrades silently (no canvas) when WebGL is unavailable.
 */
export default function BlueprintCanvas({ intro }: { intro: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const introTarget = useRef(0);

  useEffect(() => {
    introTarget.current = intro ? 1 : 0;
  }, [intro]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "low-power" });
    } catch {
      return; // graceful degradation: CSS bg only
    }

    const DPR = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(DPR);
    renderer.setClearColor(0x060a12, 1);
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      u_time: { value: 0 },
      u_res: { value: new THREE.Vector2(1, 1) },
      u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
      u_intro: { value: 0 },
      u_scroll: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: /* glsl */ `
        void main() { gl_Position = vec4(position, 1.0); }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float u_time;
        uniform vec2 u_res;
        uniform vec2 u_mouse;
        uniform float u_intro;
        uniform float u_scroll;

        float hash(vec2 p) {
          p = fract(p * vec2(234.34, 435.345));
          p += dot(p, p + 34.23);
          return fract(p.x * p.y);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float amp = 0.5;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 5; i++) {
            v += amp * noise(p);
            p = rot * p * 2.02 + vec2(0.0, u_time * 0.012);
            amp *= 0.5;
          }
          return v;
        }

        float gridLine(vec2 uv, float scale, float thick) {
          vec2 g = abs(fract(uv * scale - 0.5) - 0.5) / fwidth(uv * scale);
          float l = min(g.x, g.y);
          return 1.0 - min(l / thick, 1.0);
        }

        void main() {
          vec2 uv = gl_FragCoord.xy / u_res.xy;
          vec2 p = (gl_FragCoord.xy - 0.5 * u_res.xy) / u_res.y;

          // centered mouse in the same space
          vec2 m = vec2((u_mouse.x - 0.5) * (u_res.x / u_res.y), (u_mouse.y - 0.5));
          float md = length(p - m);

          // base ink
          vec3 col = vec3(0.024, 0.039, 0.071);

          // blueprint grids — brighten toward cursor
          float g1 = gridLine(uv + vec2(0.0, u_scroll * 0.18), 7.0, 1.5);
          float g2 = gridLine(uv + vec2(u_scroll * 0.1, 0.0), 34.0, 1.0);
          vec3 gridCol = vec3(0.20, 0.34, 0.55);
          float gi = 0.24 + 0.6 * exp(-md * 3.0);
          col += gridCol * g1 * gi * 0.6 * u_intro;
          col += gridCol * g2 * gi * 0.16 * u_intro;

          // amber core + blue rim following the cursor
          float glow = exp(-md * 5.0);
          col += vec3(1.0, 0.61, 0.24) * glow * 0.38 * u_intro;
          col += vec3(0.20, 0.42, 0.82) * exp(-md * 1.9) * 0.10 * u_intro;

          // fbm energy wisps bleeding through the grid
          float n = fbm(p * 2.7 + vec2(u_time * 0.045, -u_time * 0.03));
          float wisp = smoothstep(0.60, 0.96, n) * exp(-md * 1.35);
          col += vec3(0.95, 0.52, 0.18) * wisp * 0.34 * u_intro;

          // slow scanning line
          float scanY = fract(u_time * 0.045);
          float scan = exp(-abs(uv.y - scanY) * 120.0);
          col += vec3(0.35, 0.55, 0.9) * scan * 0.05 * u_intro;

          // grain
          float gr = hash(gl_FragCoord.xy + fract(u_time));
          col += (gr - 0.5) * 0.028;

          // vignette
          float vig = smoothstep(1.25, 0.35, length(uv - 0.5) * 1.6);
          col *= mix(0.72, 1.0, vig);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    const resize = () => {
      const w = wrap.clientWidth || 1;
      const h = wrap.clientHeight || 1;
      renderer.setSize(w, h, false);
      uniforms.u_res.value.set(w * DPR, h * DPR);
    };
    resize();
    window.addEventListener("resize", resize);

    // mouse — lerped
    const mouseT = { x: 0.5, y: 0.5 };
    const onMove = (e: PointerEvent) => {
      mouseT.x = e.clientX / window.innerWidth;
      mouseT.y = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(wrap);

    const onVis = () => { visible = !document.hidden; };
    document.addEventListener("visibilitychange", onVis);

    const t0 = performance.now();
    let raf = 0;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;

      // ease uniforms
      const u = uniforms;
      u.u_time.value = (t - t0) / 1000;
      u.u_intro.value += (introTarget.current - u.u_intro.value) * 0.045;
      u.u_mouse.value.x += (mouseT.x - u.u_mouse.value.x) * 0.07;
      u.u_mouse.value.y += (mouseT.y - u.u_mouse.value.y) * 0.07;
      const sy = window.scrollY / (window.innerHeight || 1);
      u.u_scroll.value = Math.min(sy, 1);

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      material.dispose();
      quad.geometry.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === wrap) wrap.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={wrapRef} className="hero-canvas" aria-hidden="true" />;
}
