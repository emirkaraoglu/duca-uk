import Image from "next/image";
import Link from "next/link";
import { HeroSlider, type HeroSlide } from "@/components/HeroSlider";
import { FactoryVideo } from "@/components/FactoryVideo";
import { OrderButton } from "@/components/OrderButton";
import { LazyVideo } from "@/components/LazyVideo";
import { ArrowRight } from "@/components/Icons";
import { SlidingText } from "@/components/motion/SlidingText";
import { Words } from "@/components/motion/Words";
import { families, getProduct, pad2, productsIn } from "@/content/products";
import { contact } from "@/content/site";

const p = (slug: string) => getProduct(slug)!;

const slides: HeroSlide[] = [
  {
    href: "/product/cosmo-plus",
    image: "/site/hero/cosmo-plus.webp",
    imageAlt: p("cosmo-plus").fullName,
    title: "The New Standard of Performance.",
    text: "DUCA’s new-generation pump technology delivers silent operation, balanced pressure control and long-lasting durability. Its compact design fits easily into confined spaces, for both heating and cooling systems.",
    stats: p("cosmo-plus").stats,
  },
  {
    href: "/products/erp-circulator",
    image: "/site/hero/cosmo-xl.webp",
    imageAlt: p("cosmo-xl").fullName,
    title: "Equal Distribution of Power and Performance.",
    text: "COSMO circulation pumps suit wall-hung boilers, hot and cold water circuits, and central and district heating systems. They can also be used in the mixing loops of larger installations.",
    stats: p("cosmo-xl").stats,
  },
  {
    href: "/product/force-master",
    image: "/site/hero/force-master.webp",
    imageAlt: p("force-master").fullName,
    title: "Add Power to Water, Increase Comfort!",
    text: p("force-master").description,
    stats: p("force-master").stats,
  },
  {
    href: "/product/heat-master-l",
    image: "/site/hero/heat-master-l.webp",
    imageAlt: p("heat-master-l").fullName,
    title: "Hot Water, the Moment the Tap Opens.",
    text: p("heat-master-l").description,
    stats: p("heat-master-l").stats,
  },
  {
    href: "/product/tre3l",
    image: "/site/hero/tre3l.webp",
    imageAlt: p("tre3l").fullName,
    title: "Everyday Circulation, Done Right.",
    text: p("tre3l").description,
    stats: p("tre3l").stats,
  },
];

export default function Home() {
  return (
    <>
      <h1 className="sr-only">DUCA UK: ERP circulators, home booster, re-circulation and drainage pumps</h1>
      <HeroSlider slides={slides} />
      <FactoryVideo />
      <FamiliesSection />
      <CosmoPlusIntro />
      <OrderBand />
    </>
  );
}

const isNumber = (v: string) => /^\d+(\.\d+)?$/.test(v);

function FamiliesSection() {
  return (
    <section className="relative overflow-hidden bg-navy pt-20 pb-28 text-white lg:pt-28 lg:pb-36">
      <SlidingText rows={["ERP CIRCULATOR  HOME BOOSTER  ", "RE-CIRCULATION  DRAINAGE  ERP CIRCULATOR"]} className="mb-12 lg:mb-20" />
      <div className="container-duca">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="eyebrow-bar text-3xl font-normal tracking-[0.18em] sm:text-4xl">PRODUCTS</h2>
          <p className="max-w-md text-[15px] leading-7 font-light text-white/70">
            The DUCA domestic range available in the UK, in four families.
          </p>
        </div>

        <ul data-reveal-group className="mt-12 grid grid-cols-2 border-t border-l border-white/10 lg:mt-20 lg:grid-cols-4 lg:border-t-0">
          {families.map((f) => {
            const count = productsIn(f.slug).length;
            return (
              <li key={f.slug} className="border-r border-b border-white/10 lg:border-b-0">
                <Link
                  href={`/products/${f.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden p-4 transition-colors duration-500 hover:bg-white/[0.035] sm:p-6 lg:p-8"
                >
                  <span
                    aria-hidden
                    className="absolute top-[30%] left-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-royal/0 blur-3xl transition-colors duration-700 group-hover:bg-royal/70"
                  />
                  <div className="relative aspect-square">
                    {f.image ? (
                      <Image
                        src={f.image}
                        alt={`DUCA ${f.name} pumps`}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-contain p-2 transition-transform sm:p-4 duration-700 ease-[var(--ease-out-soft)] group-hover:-translate-y-3 group-hover:scale-[1.07]"
                      />
                    ) : (
                      <div className="relative grid size-full place-items-center">
                        {[0, 1, 2].map((r) => (
                          <span
                            key={r}
                            aria-hidden
                            className="absolute size-[78%] rounded-full border border-steel/40"
                            style={{ animation: `ripple 4.2s ease-out ${r * 1.4}s infinite` }}
                          />
                        ))}
                        <span className="relative rounded-full border border-white/15 px-3 py-1 text-[10px] tracking-[0.2em] text-white/70 sm:px-4 sm:py-1.5 sm:text-xs">
                          COMING SOON
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="relative mt-4 text-lg font-semibold sm:mt-6 sm:text-2xl">{f.name}</p>
                  <p className="relative mt-1 text-xs text-white/60 sm:mt-2 sm:text-sm">{f.tagline}</p>
                  <p className="relative mt-6 flex items-center justify-between text-xs text-white/50 sm:mt-10 sm:text-sm">
                    {count ? `${pad2(count)} products` : "Coming soon"}
                    <span className="grid size-8 place-items-center rounded-full border border-white/15 sm:size-9 text-green transition-[background-color,border-color,color] duration-300 group-hover:border-green group-hover:bg-green group-hover:text-ink">
                      <ArrowRight width={16} height={16} />
                    </span>
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function CosmoPlusIntro() {
  const cosmo = p("cosmo-plus");
  return (
    <section className="bg-navy pb-24 lg:pb-32">
      <div className="container-duca">
        <div data-reveal="scale" className="grid overflow-hidden rounded-[28px] bg-white lg:grid-cols-[1.15fr_1fr]">
          <div className="relative flex flex-col items-center overflow-hidden bg-[#fdfdfd] px-6 pt-10 pb-6 lg:border-r lg:border-line lg:px-12 lg:pt-14">
            <span className="rounded-full border border-orange-400 px-4 py-1 text-xs font-medium text-orange-700">All New</span>
            <p
              aria-hidden
              data-parallax-x="-14"
              className="mt-4 text-[5.5rem] leading-none font-extrabold tracking-tight text-transparent [-webkit-text-stroke:1.5px_#c9d1df] sm:text-[8rem] lg:text-[9rem]"
            >
              COSMO+
            </p>
            <div data-parallax="-6" className="-mt-10 w-full max-w-[460px] sm:-mt-16">
              <LazyVideo
                className="aspect-square w-full [mask-image:radial-gradient(closest-side,#000_80%,transparent)]"
                src="/site/intro-cosmo-plus.mp4"
                poster="/site/intro-cosmo-plus-poster.webp"
                label="COSMO+ circulation pump turning"
              />
            </div>
          </div>
          <div data-reveal="fade" className="flex flex-col justify-center gap-8 px-7 py-12 sm:px-12 lg:py-16" style={{ ["--d" as string]: "200ms" }}>
            <p className="text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl">
              <Words text="Compared with the previous generation," delay={250} step={40} />{" "}
              <span className="text-royal">
                <Words text="up to 50 per cent" delay={500} step={40} />
              </span>{" "}
              <Words text="increase in productivity." delay={680} step={40} />
            </p>
            <p className="text-[15px] leading-7 text-muted">{cosmo.description}</p>
            <dl className="flex gap-10">
              {cosmo.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-xs text-muted">{s.label}</dt>
                  <dd className="mt-1 text-3xl font-bold tracking-tight">
                    <span data-count={isNumber(s.value) ? s.value : undefined}>{s.value}</span>
                    <span className="ml-1 text-xs font-normal text-muted">{s.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/product/cosmo-plus"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-royal px-6 text-[15px] font-semibold text-white transition-[background-color,transform] hover:bg-royal-700 active:scale-[0.97]"
              >
                Explore COSMO+ <ArrowRight width={18} height={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <OrderButton variant="ink" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const facts: { value: string; count?: string; suffix?: string; text: string }[] = [
  { value: "2–3 days", text: "typical dispatch from UK stock" },
  { value: "24 months", count: "24", suffix: " months", text: "warranty when fitted by a registered professional" },
  { value: "Free", text: "UK delivery by DPD" },
  { value: "35", count: "35", text: "countries supplied by DUCA" },
];

function OrderBand() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-duca grid items-center gap-12 lg:grid-cols-2">
        <div data-reveal>
          <h2 className="text-4xl leading-tight font-normal tracking-tight text-ink sm:text-5xl">
            <Words text="Stocked in the UK." />
            <br />
            <span className="text-royal">
              <Words text="Ready to order." delay={220} />
            </span>
          </h2>
          <p className="mt-6 max-w-lg text-[17px] leading-8 text-muted">
            DUCA pumps are distributed in the UK by {contact.company} in Sunderland. Fast-moving pumps are held in UK stock, so
            orders typically go out within two to three days. Trade customers can see prices and order on the Secon portal.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <OrderButton />
            <Link
              href="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-[15px] font-semibold text-ink transition-colors hover:border-royal hover:text-royal"
            >
              Talk to our team
            </Link>
          </div>
        </div>
        <dl data-reveal-group="scale" className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] bg-line ring-1 ring-line">
          {facts.map((f) => (
            <div key={f.value} className="group bg-white p-7 transition-colors duration-500 hover:bg-mist sm:p-9">
              <dt className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {f.count ? (
                  <>
                    <span data-count={f.count}>{f.count}</span>
                    {f.suffix}
                  </>
                ) : (
                  f.value
                )}
              </dt>
              <dd className="mt-2 text-sm leading-6 text-muted">{f.text}</dd>
              <span aria-hidden className="mt-6 block h-0.5 w-8 rounded-full bg-green transition-[width] duration-500 group-hover:w-16" />
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
