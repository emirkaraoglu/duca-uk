import Link from "next/link";
import { families } from "@/content/products";
import { contact, infoLinks, policyLinks, productRangePdf, social } from "@/content/site";
import { Logo } from "./Logo";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "./Icons";
import { OrderButton } from "./OrderButton";

const socialIcon = { Facebook: FacebookIcon, Instagram: InstagramIcon, LinkedIn: LinkedInIcon };

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-white">
      <div className="container-duca grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:py-20">
        <div>
          <p className="text-sm text-green">Telephone</p>
          <a href={contact.phoneHref} className="mt-2 block text-2xl hover:text-green">
            {contact.phone}
          </a>
          <p className="mt-6 text-sm text-green">E-mail</p>
          <a href={`mailto:${contact.emails[0].address}`} className="mt-2 block text-2xl hover:text-green">
            {contact.emails[0].address}
          </a>
          <p className="mt-6 text-sm leading-6 text-white/60">
            {contact.hours}
            <br />
            {contact.company}, {contact.addressLines.join(", ")}
          </p>
        </div>

        <FooterCol title="Products">
          {families.map((f) => (
            <li key={f.slug}>
              <Link href={`/products/${f.slug}`} className="hover:text-green">
                {f.name}
              </Link>
            </li>
          ))}
          <li>
            <a href={productRangePdf.href} target="_blank" rel="noopener" className="hover:text-green">
              Product range (PDF)
            </a>
          </li>
        </FooterCol>

        <FooterCol title="Information">
          {infoLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-green">
                {l.label}
              </Link>
            </li>
          ))}
        </FooterCol>

        <div>
          <FooterCol title="Legal">
            {policyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-green">
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterCol>
          <p className="mt-8 text-sm text-green">Social Media</p>
          <div className="mt-3 flex gap-2">
            {social.map((s) => {
              const Icon = socialIcon[s.label];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={`DUCA on ${s.label}`}
                  className="grid size-10 place-items-center rounded-full border border-white/20 transition-colors hover:border-green hover:text-green"
                >
                  <Icon width={18} height={18} />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-duca flex flex-col gap-6 py-8 text-xs leading-5 text-white/55 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p>
              {year}© <strong className="text-white">DUCA®</strong>. DUCA is a brand of Worimex Co.
            </p>
            <p>
              www.duca-pumps.co.uk is operated by {contact.company}, the UK distributor of DUCA pumps. Registered in England
              No. {contact.companyNumber}. VAT {contact.vat}.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <OrderButton size="sm" variant="outline" />
            <Logo className="h-7 w-auto" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm text-green">{title}</p>
      <ul className="mt-4 space-y-3 text-[15px] text-white/85">{children}</ul>
    </div>
  );
}
