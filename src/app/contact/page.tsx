import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { OrderButton } from "@/components/OrderButton";
import { ClockIcon, ExternalIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { contact } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact DUCA UK: call ${contact.phone} or email ${contact.emails[0].address}. ${contact.hours}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Talk to DUCA UK."
        lead={`Call us on ${contact.phone} or send us an email. Our team is available ${contact.hours}.`}
        crumbs={[{ label: "Contact" }]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div data-reveal-group="scale" className="container-duca grid gap-6 lg:grid-cols-3">
          <a
            href={contact.phoneHref}
            className="group relative flex flex-col justify-between gap-16 overflow-hidden rounded-[28px] bg-royal p-8 text-white transition-colors hover:bg-royal-700 sm:p-10 lg:row-span-2"
          >
            <span aria-hidden className="watermark absolute -right-8 -bottom-6 text-[11rem] transition-transform duration-700 group-hover:-translate-x-4">D</span>
            <span className="relative grid size-14 place-items-center rounded-full border border-white/20">
              <span aria-hidden className="absolute inset-0 rounded-full border border-green/50" style={{ animation: "ring 2.6s ease-out infinite" }} />
              <PhoneIcon width={24} height={24} className="text-green" />
            </span>
            <div>
              <p className="text-sm text-white/70">Telephone</p>
              <p className="mt-2 text-4xl font-semibold tracking-tight">{contact.phone}</p>
              <p className="mt-6 flex items-center gap-2 text-sm text-white/70">
                <ClockIcon width={16} height={16} /> {contact.hours}
              </p>
            </div>
          </a>

          {contact.emails.map((e) => (
            <a
              key={e.address}
              href={`mailto:${e.address}`}
              className="group flex flex-col gap-10 rounded-[28px] bg-mist p-8 ring-1 ring-transparent transition hover:ring-royal sm:p-10"
            >
              <MailIcon width={26} height={26} className="text-royal" />
              <div>
                <p className="text-sm text-muted">{e.label}</p>
                <p className="mt-2 text-xl font-semibold break-all text-ink group-hover:text-royal">{e.address}</p>
              </div>
            </a>
          ))}

          <a
            href={contact.mapUrl}
            target="_blank"
            rel="noopener"
            className="group flex flex-col gap-10 rounded-[28px] bg-mist p-8 ring-1 ring-transparent transition hover:ring-royal sm:p-10"
          >
            <PinIcon width={26} height={26} className="text-royal" />
            <div>
              <p className="text-sm text-muted">Address</p>
              <address className="mt-2 text-lg leading-7 font-semibold text-ink not-italic">
                {contact.company}
                <br />
                {contact.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-royal">
                Open in Google Maps <ExternalIcon width={14} height={14} />
              </span>
            </div>
          </a>
        </div>
      </section>

      <section className="bg-navy py-16 text-white">
        <div className="container-duca flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-2xl font-semibold">Trade customers</p>
            <p className="mt-1 text-white/70">See trade prices and order DUCA pumps on the Secon portal.</p>
          </div>
          <OrderButton />
        </div>
      </section>
    </>
  );
}
