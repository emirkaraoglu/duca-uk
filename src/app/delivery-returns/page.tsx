import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { delivery } from "@/content/legal";

export const metadata: Metadata = {
  title: "Delivery & Returns",
  description: "Free UK delivery by DPD, and returns within 30 days of delivery.",
  alternates: { canonical: "/delivery-returns" },
};

export default function Page() {
  return <LegalPage title="Delivery & Returns" lead="Free UK delivery by DPD, and returns within 30 days of delivery." blocks={delivery} note="As published by Secon Solar Ltd, the UK distributor of DUCA pumps." />;
}
