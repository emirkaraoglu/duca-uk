"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FACTORY_VIDEO_ID, productRangePdf } from "@/content/site";
import { ArrowRight, CloseIcon, PlayIcon } from "./Icons";
import { Words } from "./motion/Words";

/** "We produce in Türkiye" band with the factory film. The YouTube player only loads after a click. */
export function FactoryVideo() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <section className="relative bg-navy">
      <div className="absolute inset-x-0 top-0 h-1/2 bg-royal" aria-hidden />
      <div className="container-duca relative">
        <div data-reveal="clip" className="relative isolate overflow-hidden rounded-[28px] text-white">
          <div data-parallax="-22" className="absolute inset-x-0 -top-[14%] -bottom-[14%] -z-20">
            <Image
              src="/site/factory.webp"
              alt="Pump testing at the DUCA factory"
              fill
              sizes="(min-width: 1320px) 1224px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-royal via-royal/85 to-royal/40" aria-hidden />

          <div className="grid gap-12 px-7 py-14 sm:px-12 lg:grid-cols-[1.1fr_1fr] lg:px-16 lg:py-24">
            <div data-reveal="fade" style={{ ["--d" as string]: "250ms" }}>
              <p className="max-w-md text-[2.2rem] leading-[1.12] font-semibold tracking-tight sm:text-5xl">
                <Words text="We produce in Türkiye and export to 35 countries." delay={300} step={45} />
              </p>
              <Link href="/about" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold hover:text-green">
                Discover us <ArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <ul data-reveal-group="left" className="mt-12 space-y-4 text-2xl [&:hover>li:not(:hover)]:opacity-40">
                {[
                  { href: "/about", label: "About DUCA UK" },
                  { href: "/warranty", label: "Warranty" },
                  { href: productRangePdf.href, label: "Product range", external: true },
                ].map((l) => (
                  <li key={l.label} className="transition-opacity duration-300" style={{ ["--d" as string]: "500ms" }}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noopener" className="group inline-flex items-center gap-3 hover:text-green">
                        {l.label}
                        <ArrowRight width={20} height={20} className="-translate-x-2 opacity-0 transition-[translate,opacity] duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                      </a>
                    ) : (
                      <Link href={l.href} className="group inline-flex items-center gap-3 hover:text-green">
                        {l.label}
                        <ArrowRight width={20} height={20} className="-translate-x-2 opacity-0 transition-[translate,opacity] duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="group flex items-center gap-6 text-xs font-semibold tracking-[0.3em]"
              >
                <span className="transition-transform duration-500 group-hover:-translate-x-2">NOW</span>
                <span className="relative grid size-28 place-items-center rounded-full border border-white/60 transition-[transform,border-color] duration-300 group-hover:scale-105 group-hover:border-green">
                  <span aria-hidden className="absolute inset-0 rounded-full border border-white/40" style={{ animation: "ring 2.8s ease-out infinite" }} />
                  <span aria-hidden className="absolute inset-0 rounded-full border border-white/40" style={{ animation: "ring 2.8s ease-out 1.4s infinite" }} />
                  <PlayIcon width={34} height={34} className="translate-x-0.5 transition-colors group-hover:text-green" />
                </span>
                <span className="transition-transform duration-500 group-hover:translate-x-2">PLAY</span>
                <span className="sr-only">: the DUCA factory film</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/90 p-4" role="dialog" aria-modal="true" aria-label="DUCA factory film">
          <button type="button" className="absolute inset-0" aria-label="Close video" onClick={() => setOpen(false)} />
          <div className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-2xl bg-black">
            <iframe
              className="size-full"
              src={`https://www.youtube-nocookie.com/embed/${FACTORY_VIDEO_ID}?autoplay=1&rel=0`}
              title="DUCA factory film"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Close video"
          >
            <CloseIcon />
          </button>
        </div>
      )}
    </section>
  );
}
