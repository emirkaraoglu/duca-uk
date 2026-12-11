import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { modernSlavery } from "@/content/legal";

export const metadata: Metadata = {
  title: "Modern Slavery Policy",
  description: "Secon Solar Ltd takes a zero-tolerance approach to modern slavery.",
  alternates: { canonical: "/modern-slavery" },
};

export default function Page() {
  return <LegalPage title="Modern Slavery Policy" lead="Secon Solar Ltd takes a zero-tolerance approach to modern slavery." blocks={modernSlavery} note="As published by Secon Solar Ltd, the UK distributor of DUCA pumps." />;
}
