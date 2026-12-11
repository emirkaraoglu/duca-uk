"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One observer for the whole site, mounted once in the layout.
 *
 *  [data-reveal]        enters when scrolled into view (variants: up, fade, scale, clip, left, right)
 *  [data-reveal-group]  its children reveal one after another
 *  [data-parallax="n"]  moves n px per 100 px the element is away from the viewport centre
 *  [data-parallax-x]    same, sideways (used by the sliding outline text)
 *  [data-count]         counts up to its number when revealed
 *
 * Content stays visible without JavaScript: the hidden start states only apply under html.js.
 */
export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- reveal -----------------------------------------------------------
    const reveal = (el: HTMLElement) => {
      el.classList.add("is-in");
      io.unobserve(el);
      el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
      if (el.hasAttribute("data-count")) countUp(el);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) reveal(e.target as HTMLElement);
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((g) => {
        Array.from(g.children).forEach((c, n) => {
          const child = c as HTMLElement;
          if (!child.hasAttribute("data-reveal")) child.setAttribute("data-reveal", g.dataset.revealGroup || "up");
          child.style.setProperty("--i", String(n));
        });
      });
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => {
        if (reduce) el.classList.add("is-in");
        else io.observe(el);
      });
    };
    scan();
    let pending = 0;
    const mo = new MutationObserver(() => {
      if (pending) return;
      pending = window.setTimeout(() => {
        pending = 0;
        scan();
      }, 120);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // --- parallax ---------------------------------------------------------
    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-parallax],[data-parallax-x]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const offset = (r.top + r.height / 2 - vh / 2) / 100;
        const y = Number(el.dataset.parallax || 0) * offset;
        const x = Number(el.dataset.parallaxX || 0) * offset;
        el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      });
      // Safety net for fast scrolling and clipped elements the observer cannot see
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 0.9) reveal(el);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    if (!reduce) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      tick();
    }

    return () => {
      io.disconnect();
      mo.disconnect();
      window.clearTimeout(pending);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}

function countUp(el: HTMLElement) {
  if (el.dataset.counted) return;
  el.dataset.counted = "1";
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target)) return;
  const decimals = (el.dataset.count!.split(".")[1] || "").length;
  const start = performance.now();
  const dur = 1400;
  const step = (t: number) => {
    const p = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - p, 4);
    el.textContent = (target * eased).toFixed(decimals);
    if (p < 1) requestAnimationFrame(step);
  };
  el.textContent = (0).toFixed(decimals);
  requestAnimationFrame(step);
}
