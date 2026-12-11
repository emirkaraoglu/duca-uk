import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { warranty } from "@/content/legal";

export const metadata: Metadata = {
  title: "Warranty",
  description: "Two-year warranty on DUCA pumps installed by a registered industry professional.",
  alternates: { canonical: "/warranty" },
};

export default function Page() {
  return <LegalPage title="Warranty" lead="Two-year warranty on DUCA pumps installed by a registered industry professional." blocks={warranty} note="As published by Secon Solar Ltd, the UK distributor of DUCA pumps." />;
}
