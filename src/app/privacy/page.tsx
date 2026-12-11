import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { contact } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy & Cookies",
  description: "How www.duca-pumps.co.uk handles personal data and cookies.",
  alternates: { canonical: "/privacy" },
};

// Written for this site, which has no accounts, cart, forms or analytics.
// To be confirmed by Secon Solar Ltd before launch.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy & Cookies" lead="This site does not set cookies and does not collect personal data through forms." note="Last updated 11 December 2026.">
      <h2>Who we are</h2>
      <p>
        www.duca-pumps.co.uk is operated by {contact.company}, {contact.addressLines.join(", ")} (registered in England No.{" "}
        {contact.companyNumber}), the UK distributor of DUCA pumps. {contact.company} is the data controller for this site.
      </p>

      <h2>What this site collects</h2>
      <p>
        This site is a product catalogue. It has no user accounts, shopping cart, newsletter or contact forms, and it does not use
        analytics or advertising tools. If you email or call us, we use what you send only to answer you and to handle any order
        that follows.
      </p>
      <p>
        Like any website, our hosting provider records technical information, such as your IP address, browser type and the pages
        requested, in server logs. These logs are used to keep the site secure and working, and are kept for a limited period.
      </p>

      <h2>Cookies</h2>
      <p>
        This site does not set any cookies. The factory film on the home page is served by YouTube in privacy-enhanced mode and
        only loads when you press play; YouTube’s own policies apply from that point.
      </p>

      <h2>Ordering and other sites</h2>
      <p>
        Orders are placed on the Secon portal (seconrenewables.com), and the address link opens Google Maps. Those sites have their
        own privacy and cookie policies, which apply when you visit them.
      </p>

      <h2>Your rights</h2>
      <p>
        Under UK data protection law you can ask for a copy of the personal data we hold about you, and ask us to correct or delete
        it, or to restrict or stop using it. To make a request, email{" "}
        <a className="text-royal underline" href={`mailto:${contact.emails[0].address}`}>
          {contact.emails[0].address}
        </a>{" "}
        or write to us at the address above.
      </p>
      <p>
        If you are unhappy with how we have handled your data, you can complain to the Information Commissioner’s Office at
        ico.org.uk. You can also <Link className="text-royal underline" href="/contact">contact us</Link> first and we will try to
        put it right.
      </p>
    </LegalPage>
  );
}
