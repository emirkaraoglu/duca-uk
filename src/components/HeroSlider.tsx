"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { pad2 } from "@/content/products";
import { ArrowRight, ChevronLeft, ChevronRight } from "./Icons";
import { FlowLines } from "./motion/FlowLines";
import { Words } from "./motion/Words";

export type HeroSlide = {
  href: string;
  image: string;
  imageAlt: string;
  title: string;
  text: string;
  stats: { label: string; value: string; unit: string }[];
};

const INTERVAL = 7000;

/** Endless vertical outline lettering, one column rising and one falling, as on ducapump.com. */
function VerticalMarquee({ fill = false, reverse = false }: { fill?: boolean; reverse?: boolean }) {
  const word = (
    <span className="block py-6 [writing-mode:vertical-rl]">
      DUCA&nbsp;&nbsp;DUCA&nbsp;&nbsp;DUCA&nbsp;&nbsp;
    </span>
  );
  return (
    <div className="h-full overflow-hidden">
      <div
        className={`watermark text-[17rem] leading-none ${fill ? "watermark-fill" : ""}`}
        style={{ animation: `${reverse ? "marquee-down" : "marquee-up"} 38s linear infinite` }}
      >
        {word}
        {word}
      </div>
    </div>
  );
}

/**
 * Home opener after ducapump.com: product on the left over flowing lines and the moving
 * DUCA lettering, numbered copy and key figures on the right. Images and copy slide together.
 */
export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [state, setState] = useState({ i: 0, prev: -1, dir: 1 });
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const stage = useRef<HTMLElement>(null);
  const { i, prev, dir } = state;

  const go = useCallback(
    (n: number, d?: number) =>
      setState((s) => {
        const next = (n + slides.length) % slides.length;
        if (next === s.i) return s;
        return { i: next, prev: s.i, dir: d ?? (n > s.i ? 1 : -1) };
      }),
    [slides.length],
  );

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = window.setTimeout(() => go(i + 1, 1), INTERVAL);
    return () => window.clearTimeout(timer.current);
  }, [i, paused, go]);

  // Pointer parallax: the product leans away from the cursor, the lettering towards it
  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    stage.current.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    stage.current.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  const s = slides[i];

  return (
    <section
      ref={stage}
      aria-roledescription="carousel"
      aria-label="Featured DUCA pumps"
      className="relative overflow-hidden bg-royal text-white"
      onPointerMove={onPointerMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Moving DUCA lettering */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-[38%] hidden gap-4 opacity-90 transition-transform duration-700 ease-out lg:flex"
        style={{ transform: "translate(calc(var(--mx, 0) * 24px), calc(var(--my, 0) * 16px))" }}
      >
        <VerticalMarquee />
        <VerticalMarquee fill reverse />
      </div>

      {/* Flowing lines behind the product */}
      <FlowLines className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-[58%] lg:block" />
      <div aria-hidden className="absolute inset-y-0 left-1/2 hidden w-px bg-white/15 lg:block" />

      <div className="container-duca relative grid min-h-[100svh] items-center gap-8 pt-28 pb-14 lg:grid-cols-2 lg:gap-16 lg:pt-32 lg:pb-20">
        {/* Image */}
        <div data-parallax="-10" className="relative order-2 lg:order-1">
          <div
            aria-hidden
            className="absolute top-1/2 left-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(120_150_255/0.45),rgb(30_48_132/0)_70%)] blur-2xl"
            style={{ animation: "glow 7s ease-in-out infinite" }}
          />
          <div
            className="relative mx-auto aspect-square w-full max-w-[600px] transition-transform duration-700 ease-out"
            style={{ transform: "translate(calc(var(--mx, 0) * -22px), calc(var(--my, 0) * -14px))" }}
          >
            {slides.map((sl, n) => {
              const active = n === i;
              const side = n === prev ? -dir : dir;
              return (
                <Link
                  key={sl.href + n}
                  href={sl.href}
                  tabIndex={active ? 0 : -1}
                  aria-hidden={!active}
                  className={`absolute inset-0 will-change-transform ${active ? "" : "pointer-events-none"}`}
                  style={{
                    opacity: active ? 1 : 0,
                    transform: active ? "none" : `translateX(${side * 26}%) scale(0.86) rotate(${side * 4}deg)`,
                    transition: `transform 1.1s var(--ease-out-soft) ${active ? "120ms" : "0ms"}, opacity ${active ? "0.9s" : "0.5s"} ease ${active ? "120ms" : "0ms"}`,
                  }}
                >
                  <div className="animate-float size-full" style={{ animationDelay: `${n * -1.3}s` }}>
                    <Image
                      src={sl.image}
                      alt={sl.imageAlt}
                      fill
                      priority={n === 0}
                      loading={n === 0 ? undefined : "eager"}
                      sizes="(min-width: 1024px) 600px, 90vw"
                      className="object-contain drop-shadow-[0_50px_50px_rgb(6_30_59/0.6)]"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Copy */}
        <div className="order-1 lg:order-2 lg:pl-4">
          <div className="animate-rise flex items-center justify-between">
            <p className="text-sm font-semibold tabular-nums" aria-live="polite">
              <span key={i} className="inline-block animate-rise">
                {pad2(i + 1)}
              </span>
              <span className="mx-2 text-white/50">/</span>
              {pad2(slides.length)}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(i - 1, -1)}
                className="grid size-10 place-items-center rounded-full border border-white/40 transition-[color,border-color,transform] hover:border-green hover:text-green active:scale-90"
                aria-label="Previous slide"
              >
                <ChevronLeft width={16} height={16} />
              </button>
              <button
                type="button"
                onClick={() => go(i + 1, 1)}
                className="grid size-10 place-items-center rounded-full border border-white/40 transition-[color,border-color,transform] hover:border-green hover:text-green active:scale-90"
                aria-label="Next slide"
              >
                <ChevronRight width={16} height={16} />
              </button>
            </div>
          </div>

          <div key={i} className="mt-10 lg:mt-16">
            <h2 className="text-[2.4rem] leading-[1.1] font-normal tracking-tight sm:text-5xl lg:text-[3.4rem]">
              <Words text={s.title} mode="now" delay={150} />
            </h2>
            <p className="animate-rise mt-6 max-w-xl text-[15px] leading-7 font-light text-white/85 [animation-delay:380ms]">
              {s.text}
            </p>
            <dl className="mt-10 flex gap-12">
              {s.stats.map((st, n) => (
                <div key={st.label} className="animate-rise" style={{ animationDelay: `${480 + n * 90}ms` }}>
                  <dt className="text-xs text-white/70">{st.label}</dt>
                  <dd className="stat-value mt-2">
                    {st.value}
                    <span className="ml-1 text-sm font-normal text-white/70">{st.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              href={s.href}
              className="animate-rise group mt-10 inline-flex items-center gap-2 text-[15px] font-semibold text-green [animation-delay:640ms]"
            >
              View product
              <ArrowRight width={18} height={18} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>

          <div className="mt-12 flex gap-2" role="tablist" aria-label="Choose slide">
            {slides.map((sl, n) => (
              <button
                key={sl.title}
                type="button"
                role="tab"
                aria-selected={n === i}
                aria-label={`Slide ${n + 1}: ${sl.title}`}
                onClick={() => go(n)}
                className="group relative h-6 flex-1"
              >
                <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/15 transition-colors group-hover:bg-white/30">
                  <span
                    className={`absolute inset-y-0 left-0 rounded-full bg-green ${n === i ? "w-full" : n < i ? "w-full opacity-40" : "w-0"}`}
                    style={n === i && !paused ? { animation: `progress ${INTERVAL}ms linear both` } : undefined}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div aria-hidden className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex">
        <span className="h-12 w-px overflow-hidden bg-white/15">
          <span className="block h-1/2 w-px bg-green" style={{ animation: "scroll-cue 2.2s var(--ease-out-soft) infinite" }} />
        </span>
      </div>
      <style>{`@keyframes progress{from{width:0}to{width:100%}}@keyframes scroll-cue{from{transform:translateY(-100%)}to{transform:translateY(200%)}}`}</style>
    </section>
  );
}
