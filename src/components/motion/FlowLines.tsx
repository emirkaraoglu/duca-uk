"use client";

import { useEffect, useRef } from "react";

/**
 * Slow, flowing hairlines behind the hero product, in the spirit of the animated
 * line field on ducapump.com. Plain 2D canvas; stops when off screen or the tab is hidden,
 * and draws a single still frame for reduced motion.
 */
export function FlowLines({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const LINES = 26;
    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // A twisting ribbon of hairlines: every line follows the same slow wave, spread apart by a
    // width that breathes along the curve, fading out at both ends.
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const time = t / 1000;
      const steps = 120;
      const fadeWhite = ctx.createLinearGradient(0, 0, w, 0);
      fadeWhite.addColorStop(0, "rgba(255,255,255,0)");
      fadeWhite.addColorStop(0.35, "rgba(255,255,255,0.16)");
      fadeWhite.addColorStop(0.75, "rgba(255,255,255,0.12)");
      fadeWhite.addColorStop(1, "rgba(255,255,255,0)");
      const fadeGreen = ctx.createLinearGradient(0, 0, w, 0);
      fadeGreen.addColorStop(0, "rgba(105,251,132,0)");
      fadeGreen.addColorStop(0.45, "rgba(105,251,132,0.45)");
      fadeGreen.addColorStop(1, "rgba(105,251,132,0)");
      for (let k = 0; k < LINES; k++) {
        const rel = k / (LINES - 1) - 0.5;
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * w;
          const base = 0.56 + 0.1 * Math.sin(u * 3.1 + time * 0.22) + 0.035 * Math.sin(u * 7.3 - time * 0.17);
          const width = 0.16 * Math.cos(u * 2.6 + time * 0.28 + 0.8) + 0.05 * Math.sin(u * 5 - time * 0.2);
          const y = h * (base + rel * width);
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const accent = k === Math.round(LINES * 0.3);
        ctx.strokeStyle = accent ? fadeGreen : fadeWhite;
        ctx.globalAlpha = accent ? 1 : 0.45 + 0.55 * (1 - Math.abs(rel) * 2);
        ctx.lineWidth = accent ? 1.25 : 0.9;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    let raf = 0;
    let visible = true;
    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && visible && !document.hidden && !reduce) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    draw(0);
    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
