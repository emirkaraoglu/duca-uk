import type { Metadata } from "next";
import { Words } from "@/components/motion/Words";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { OrderButton } from "@/components/OrderButton";
import { contact, productRangePdf } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "DUCA is a Turkish pump brand founded in 2017 and exporting to 35 countries. In the UK, DUCA pumps are stocked and supplied by Secon Solar Ltd.",
  alternates: { canonical: "/about" },
};

const figures = [
  ["2017", "DUCA brand founded"],
  ["35+", "countries supplied"],
  ["6+", "product families"],
  ["100+", "product types"],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="We produce in Türkiye and export to 35 countries."
        lead="DUCA makes pumps for boilers, homes and commercial projects. In the UK, the range is stocked and supplied by Secon Solar Ltd."
        crumbs={[{ label: "About DUCA UK" }]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="container-duca grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <h2 className="text-4xl leading-tight font-normal tracking-tight sm:text-5xl">
              <Words text="Pumps made with" /> <span className="text-royal"><Words text="people" delay={170} /></span>{" "}
              <Words text="in mind." delay={230} />
            </h2>
            <div className="mt-8 space-y-5 text-[17px] leading-8 text-muted">
              <p>
                DUCA is a Turkish brand established in 2017. It entered the European market in 2018 and now exports to 35
                countries from its Istanbul distribution centre. In 2025, DUCA moved into a new factory built for more efficient
                manufacturing.
              </p>
              <p>
                Against complex technology and monopolised products, DUCA offers pumps that are easy to install, energy-efficient
                and good value, with solutions for installers and end users alike.
              </p>
            </div>
          </div>
          <div data-reveal="clip" className="relative aspect-[6/5] overflow-hidden rounded-[28px] bg-mist">
            <div data-parallax="-14" className="absolute inset-x-0 -inset-y-[10%]">
              <Image src="/site/about-side.webp" alt="DUCA engineers reviewing a pump design" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white lg:py-24">
        <dl data-reveal-group className="container-duca grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {figures.map(([k, v]) => (
            <div key={k} className="border-l border-white/15 pl-6">
              <dt className="text-5xl font-bold tracking-tight lg:text-6xl">
                {/^\d{1,3}\+?$/.test(k) ? (
                  <>
                    <span data-count={k.replace("+", "")}>{k.replace("+", "")}</span>
                    {k.endsWith("+") ? "+" : ""}
                  </>
                ) : (
                  k
                )}
              </dt>
              <dd className="mt-3 text-sm text-white/60">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-mist py-20 lg:py-28">
        <div className="container-duca grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div data-reveal>
            <h2 className="eyebrow-bar text-3xl font-normal tracking-tight sm:text-4xl">DUCA in the UK</h2>
            <div className="mt-8 space-y-5 text-[17px] leading-8 text-muted">
              <p>
                DUCA UK is managed by the UK distributor {contact.company}, a specialist renewables company with a strong
                reputation for customer service. Secon chose DUCA for three reasons: competitive pricing, high product quality and
                excellent warranty support.
              </p>
              <p>
                Secon’s in-house technical experts can help you choose the right pump. Fast-moving stock is held in the UK, so
                orders are typically fulfilled within two to three days.
              </p>
            </div>
          </div>
          <div data-reveal="right" className="flex flex-col justify-center gap-5 rounded-[28px] bg-white p-8 ring-1 ring-line sm:p-12">
            <p className="text-2xl font-semibold text-ink">Ready to order?</p>
            <p className="text-muted">See trade prices and order on the Secon portal, or talk to the team about your project.</p>
            <div className="flex flex-wrap gap-3">
              <OrderButton variant="ink" />
              <Link
                href="/contact"
                className="inline-flex h-12 items-center rounded-full border border-line px-6 text-[15px] font-semibold hover:border-royal hover:text-royal"
              >
                Contact us
              </Link>
            </div>
            <a href={productRangePdf.href} target="_blank" rel="noopener" className="text-sm font-semibold text-royal hover:underline">
              {productRangePdf.label}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
