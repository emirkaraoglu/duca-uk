import Link from "next/link";
import { Words } from "./motion/Words";
import { ChevronRight } from "./Icons";

type Crumb = { href?: string; label: string };

/** Royal-blue page opener with the outlined DUCA watermark, used on every inner page. */
export function PageHero({
  title,
  lead,
  crumbs,
  children,
}: {
  title: string;
  lead?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-royal pt-36 pb-16 text-white lg:pt-48 lg:pb-24">
      <span aria-hidden data-parallax-x="-40" className="watermark absolute -right-6 -bottom-10 text-[13rem] lg:text-[22rem]">
        DUCA
      </span>
      <div className="container-duca relative">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="animate-rise mb-8 text-sm text-white/60">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-green">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight width={14} height={14} />
                  {c.href ? (
                    <Link href={c.href} className="hover:text-green">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="max-w-4xl text-[2.75rem] leading-[1.05] font-normal tracking-tight sm:text-6xl lg:text-7xl">
          <Words text={title} mode="now" delay={80} />
        </h1>
        {lead && <p className="animate-rise mt-6 max-w-2xl text-lg leading-8 font-light text-white/80 [animation-delay:300ms]">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
