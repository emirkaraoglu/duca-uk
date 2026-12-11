import type { Metadata } from "next";
import { Words } from "@/components/motion/Words";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { families, productsIn } from "@/content/products";
import { productRangePdf } from "@/content/site";

export const metadata: Metadata = {
  title: "Products",
  description: "The DUCA pump range for the UK: ERP circulators, home booster, re-circulation and drainage pumps.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Products"
        lead="The DUCA domestic range available in the UK, in four families."
        crumbs={[{ label: "Products" }]}
      >
        <a
          href={productRangePdf.href}
          target="_blank"
          rel="noopener"
          className="mt-8 inline-flex text-[15px] font-semibold text-green hover:underline"
        >
          {productRangePdf.label}
        </a>
      </PageHero>

      {families.map((f, n) => {
        const items = productsIn(f.slug);
        return (
          <section key={f.slug} className={n % 2 ? "bg-white py-16 lg:py-20" : "bg-mist py-16 lg:py-20"}>
            <div className="container-duca">
              <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-normal tracking-tight sm:text-4xl">
                    <Words text={f.name} />
                  </h2>
                  <p className="mt-2 max-w-2xl text-muted">{f.intro}</p>
                </div>
                <Link href={`/products/${f.slug}`} className="text-[15px] font-semibold text-royal hover:underline">
                  {items.length ? `View ${f.name}` : "Ask about availability"}
                </Link>
              </div>
              {items.length > 0 && (
                <ul data-reveal-group className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((p) => (
                    <li key={p.slug}>
                      <ProductCard product={p} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}
