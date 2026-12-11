"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { families, products, productsIn, pad2 } from "@/content/products";
import { infoLinks, productRangePdf } from "@/content/site";
import { Logo } from "./Logo";
import { OrderButton } from "./OrderButton";
import { CloseIcon, MenuIcon, SearchIcon, ArrowRight } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);

  useEffect(() => {
    // Tuck the bar away while reading downwards, bring it back on the way up
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 480);
        last = y;
      }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Close overlays when the route changes (e.g. browser back).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenu(false);
    setSearch(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = menu || search ? "hidden" : "";
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        setSearch(false);
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menu, search]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-white transition-[background-color,box-shadow,height,translate] duration-500 ease-[var(--ease-out-soft)] ${
          hidden && !menu && !search ? "-translate-y-full" : ""
        } ${
          scrolled ? "bg-royal/90 shadow-[0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-xl backdrop-saturate-150" : "bg-transparent"
        }`}
      >
        <div
          className={`container-duca flex items-center gap-6 transition-[height] duration-300 ${
            scrolled ? "h-[72px]" : "h-[88px] lg:h-[112px]"
          }`}
        >
          <Link href="/" aria-label="DUCA UK home" className="shrink-0">
            <Logo className="h-8 w-auto lg:h-10" />
          </Link>

          <nav aria-label="Product families" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {families.map((f) => {
                const active = pathname === `/products/${f.slug}`;
                return (
                  <li key={f.slug}>
                    <Link
                      href={`/products/${f.slug}`}
                      aria-current={active ? "page" : undefined}
                      className={`relative rounded-full px-4 py-2 text-[15px] transition-colors after:absolute after:inset-x-4 after:bottom-0.5 after:h-px after:origin-left after:bg-green after:transition-transform after:duration-500 after:ease-[var(--ease-out-soft)] hover:text-green hover:after:scale-x-100 ${
                        active ? "text-green after:scale-x-100" : "text-white after:scale-x-0"
                      }`}
                    >
                      {f.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-4">
            <button
              type="button"
              onClick={() => setSearch(true)}
              className="grid size-10 place-items-center rounded-full transition-colors hover:bg-white/10"
              aria-label="Search products"
            >
              <SearchIcon width={22} height={22} />
            </button>
            <span className="hidden sm:block">
              <OrderButton size="sm" />
            </span>
            <button
              type="button"
              onClick={() => setMenu(true)}
              className="grid size-10 place-items-center rounded-full transition-colors hover:bg-white/10"
              aria-label="Open menu"
              aria-expanded={menu}
            >
              <MenuIcon width={22} height={22} />
            </button>
          </div>
        </div>
      </header>

      {menu && <MenuPanel onClose={() => setMenu(false)} />}
      {search && <SearchPanel onClose={() => setSearch(false)} />}
    </>
  );
}

function MenuPanel({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] flex" role="dialog" aria-modal="true" aria-label="Menu">
      <button type="button" aria-label="Close menu" onClick={onClose} className="absolute inset-0 bg-ink/60 backdrop-blur-sm" />
      <div className="animate-rise relative ml-auto flex h-full w-full max-w-[560px] flex-col overflow-y-auto bg-white px-8 py-8 text-ink sm:px-12">
        <div className="flex items-center justify-between">
          <Logo tone="light" className="h-8 w-auto" />
          <button
            type="button"
            onClick={onClose}
            className="grid size-11 place-items-center rounded-full bg-mist transition-colors hover:bg-line"
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>

        <p className="mt-14 text-[2rem] font-light">Products</p>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {families.map((f) => {
            const n = productsIn(f.slug).length;
            return (
              <li key={f.slug}>
                <Link href={`/products/${f.slug}`} onClick={onClose} className="group flex items-center justify-between py-4">
                  <span>
                    <span className="block text-lg font-semibold group-hover:text-royal">{f.name}</span>
                    <span className="text-sm text-muted">{f.tagline}</span>
                  </span>
                  <span className="text-sm text-muted tabular-nums">{n ? `${pad2(n)} products` : "Coming soon"}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="mt-12 text-[2rem] font-light">DUCA UK</p>
        <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-[15px]">
          {infoLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={onClose} className="hover:text-royal">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={productRangePdf.href} target="_blank" rel="noopener" className="hover:text-royal">
              Product range (PDF)
            </a>
          </li>
        </ul>

        <div className="mt-auto pt-12">
          <div className="rounded-2xl bg-royal p-6 text-white">
            <p className="text-lg font-semibold">Trade customers</p>
            <p className="mt-1 text-sm text-white/75">See trade prices and order DUCA pumps on the Secon portal.</p>
            <OrderButton className="mt-5" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => input.current?.focus(), []);
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return products;
    return products.filter((p) =>
      [p.name, p.fullName, p.family, p.description].some((s) => s.toLowerCase().includes(t)),
    );
  }, [q]);

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-royal text-white" role="dialog" aria-modal="true" aria-label="Search">
      <div className="container-duca py-8">
        <div className="flex items-center justify-between">
          <Logo className="h-8 w-auto" />
          <button
            type="button"
            onClick={onClose}
            className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            aria-label="Close search"
          >
            <CloseIcon />
          </button>
        </div>
        <label className="mt-16 block">
          <span className="sr-only">Search products</span>
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search pumps, e.g. COSMO"
            className="w-full border-b border-white/30 bg-transparent pb-4 text-3xl font-light placeholder:text-white/40 focus:border-green focus:outline-none sm:text-5xl"
          />
        </label>
        <p className="mt-6 text-sm text-white/60" aria-live="polite">
          {results.length} {results.length === 1 ? "product" : "products"}
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <li key={p.slug}>
              <Link href={`/product/${p.slug}`} onClick={onClose} className="group flex items-center justify-between rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10 transition-colors hover:bg-white/[0.12]">
                <span>
                  <span className="block text-lg font-semibold">{p.name}</span>
                  <span className="text-sm text-white/60 capitalize">{p.family.replace("-", " ")}</span>
                </span>
                <ArrowRight className="text-green transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
