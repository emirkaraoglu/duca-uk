import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { terms } from "@/content/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions of sale of Secon Solar Ltd.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalPage title="Terms & Conditions" lead="Terms and conditions of sale of Secon Solar Ltd." blocks={terms} note="As published by Secon Solar Ltd, the UK distributor of DUCA pumps." />;
}
