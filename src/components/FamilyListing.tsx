"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { families, productsIn, type Family, type Product } from "@/content/products";
import { ProductCard } from "./ProductCard";

type Sort = "default" | "az" | "za";

/** Family page body as on ducapump.com: family list on the left, count + sort and product grid on the right. */
export function FamilyListing({ family, items }: { family: Family; items: Product[] }) {
  const [sort, setSort] = useState<Sort>("default");
  const sorted = useMemo(() => {
    if (sort === "default") return items;
    const s = [...items].sort((a, b) => a.name.localeCompare(b.name, "en"));
    return sort === "az" ? s : s.reverse();
  }, [items, sort]);

  return (
    <div className="container-duca grid grid-cols-[minmax(0,1fr)] gap-10 py-14 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14 lg:py-20">
      <aside className="min-w-0">
        <p className="text-sm font-semibold text-muted">Families</p>
        <ul className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible">
          {families.map((f) => {
            const active = f.slug === family.slug;
            const n = productsIn(f.slug).length;
            return (
              <li key={f.slug} className="shrink-0">
                <Link
                  href={`/products/${f.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between gap-6 rounded-full px-4 py-2.5 text-[15px] transition-colors lg:rounded-xl ${
                    active ? "bg-royal text-white" : "bg-mist text-ink hover:bg-line lg:bg-transparent"
                  }`}
                >
                  {f.name}
                  <span className={`text-sm tabular-nums ${active ? "text-white/70" : "text-muted"}`}>({n})</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <p className="text-[15px]">
            <strong className="font-semibold">{items.length}</strong> {items.length === 1 ? "product" : "products"} found
          </p>
          {items.length > 1 && (
            <label className="flex items-center gap-3 text-sm text-muted">
              Sort by
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="rounded-full border border-line bg-white px-4 py-2 text-ink focus:border-royal focus:outline-none"
              >
                <option value="default">Default</option>
                <option value="az">A to Z</option>
                <option value="za">Z to A</option>
              </select>
            </label>
          )}
        </div>

        {sorted.length ? (
          <ul data-reveal-group className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {sorted.map((p, n) => (
              <li key={p.slug}>
                <ProductCard product={p} priority={n < 3} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 rounded-[28px] bg-mist px-8 py-16 text-center sm:px-16">
            <p className="text-2xl font-semibold text-ink">The {family.name} range is coming to the UK.</p>
            <p className="mx-auto mt-3 max-w-lg text-muted">
              Tell us what you need and our team will come back to you with availability and pricing.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex h-12 items-center rounded-full bg-royal px-6 text-[15px] font-semibold text-white hover:bg-royal-700"
            >
              Contact the UK team
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
