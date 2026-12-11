import type { Metadata } from "next";
import Image from "next/image";
import { Words } from "@/components/motion/Words";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/ProductGallery";
import { SpecTabs } from "@/components/SpecTabs";
import { ProductCard } from "@/components/ProductCard";
import { OrderButton } from "@/components/OrderButton";
import { ChevronRight, DownloadIcon } from "@/components/Icons";
import { getFamily, getProduct, products, productsIn } from "@/content/products";
import { contact, site } from "@/content/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name} ${getFamily(p.family)?.tagline.toLowerCase().replace(/s$/, "")}`,
    description: `${p.fullName}. ${p.stats.map((s) => `${s.label} ${s.value} ${s.unit}`).join(", ")}. ${p.description}`.slice(0, 300),
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { images: [{ url: p.images[0], alt: p.fullName }] },
  };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const family = getFamily(product.family)!;
  const related = productsIn(product.family).filter((p) => p.slug !== product.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.fullName,
    brand: { "@type": "Brand", name: "DUCA" },
    category: `${family.name} pumps`,
    description: product.description,
    image: product.images.map((i) => `${site.url}${i}`),
    url: `${site.url}/product/${product.slug}`,
    additionalProperty: product.specs.map((s) => ({ "@type": "PropertyValue", name: s.label, value: s.value })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Entrance */}
      <section className="relative overflow-hidden bg-royal text-white">
        <span aria-hidden data-parallax-x="-40" className="watermark absolute -bottom-12 left-[42%] hidden text-[22rem] lg:block">
          DUCA
        </span>
        <div className="container-duca relative grid items-center gap-10 pt-32 pb-16 lg:grid-cols-2 lg:gap-16 lg:pt-44 lg:pb-24">
          <div>
            <nav aria-label="Breadcrumb" className="animate-rise mb-8 text-sm text-white/60">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/" className="hover:text-green">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight width={14} height={14} />
                  <Link href={`/products/${family.slug}`} className="hover:text-green">
                    {family.name}
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight width={14} height={14} />
                  <span aria-current="page" className="text-white">
                    {product.name}
                  </span>
                </li>
              </ol>
            </nav>
            <h1 className="text-6xl leading-none font-normal tracking-tight sm:text-7xl lg:text-8xl">
              <Words text={product.name} mode="now" delay={80} />
              <span className="sr-only"> – {product.fullName}</span>
            </h1>

            <div className="animate-rise mt-10 rounded-[24px] bg-navy/95 p-7 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] [animation-delay:260ms] sm:p-9">
              <div className="h-1 w-full rounded-full bg-gradient-to-r from-green/0 via-green to-green/0 opacity-60" aria-hidden />
              <p className="mt-7 text-[15px] leading-7 font-light text-white/85">{product.description}</p>
              <dl className="mt-8 flex gap-12">
                {product.stats.map((s) => (
                  <div key={s.label}>
                    <dt className="text-xs text-white/60">{s.label}</dt>
                    <dd className="stat-value mt-2">
                      {s.value}
                      <span className="ml-1 text-sm font-normal text-white/60">{s.unit}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-9 flex flex-wrap gap-3">
                {product.datasheet && (
                  <a
                    href={product.datasheet}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-green px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-white active:scale-[0.97]"
                  >
                    <DownloadIcon width={18} height={18} /> Data sheet
                  </a>
                )}
                <OrderButton variant="outline" />
              </div>
            </div>
          </div>

          <ProductGallery images={product.images} alt={product.fullName} />
        </div>
      </section>

      {/* Main info */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-duca grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="relative">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-start gap-6">
                <p
                  aria-hidden
                  data-parallax="-12"
                  className="hidden text-[5.5rem] leading-none font-extrabold tracking-tight text-transparent [writing-mode:vertical-rl] [-webkit-text-stroke:1.5px_#c9d1df] lg:block"
                >
                  {product.name}
                </p>
                <div className="flex-1">
                  <div data-reveal="scale" className="relative hidden aspect-square w-full max-w-[320px] lg:block">
                    <Image
                      src={product.images[0]}
                      alt=""
                      fill
                      sizes="320px"
                      className="animate-float object-contain"
                    />
                  </div>
                  <dl data-reveal className="flex gap-10 lg:mt-6">
                    {product.stats.map((s) => (
                      <div key={s.label}>
                        <dt className="text-xs text-muted">{s.label}</dt>
                        <dd className="mt-1 text-3xl font-bold tracking-tight">
                          <span data-count={/^\d+(\.\d+)?$/.test(s.value) ? s.value : undefined}>{s.value}</span>
                          <span className="ml-1 text-xs font-normal text-muted">{s.unit}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {product.features && (
                    <ul data-reveal-group="left" className="mt-10 space-y-3 text-[15px] leading-6 text-ink/80">
                      {product.features.map((f) => (
                        <li key={f} className="flex gap-3">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-green ring-4 ring-green/20" aria-hidden />
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div data-reveal>
            <SpecTabs product={product} />
            <div className="mt-12 flex flex-col gap-6 rounded-[24px] bg-mist p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
              <div>
                <p className="text-lg font-semibold text-ink">Order the {product.name}</p>
                <p className="mt-1 text-sm text-muted">Trade prices and stock on the Secon portal. Questions? Call {contact.phone}.</p>
              </div>
              <OrderButton variant="ink" />
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-mist py-20 lg:py-28">
          <div className="container-duca">
            <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl font-normal tracking-tight sm:text-4xl">
                <Words text={`More ${family.name} pumps`} />
              </h2>
              <Link href={`/products/${family.slug}`} className="text-[15px] font-semibold text-royal hover:underline">
                View all {family.name}
              </Link>
            </div>
            <ul data-reveal-group className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.slice(0, 4).map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
