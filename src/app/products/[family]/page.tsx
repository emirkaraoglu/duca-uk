import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { FamilyListing } from "@/components/FamilyListing";
import { families, getFamily, productsIn } from "@/content/products";

export function generateStaticParams() {
  return families.map((f) => ({ family: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[family]">): Promise<Metadata> {
  const f = getFamily((await params).family);
  if (!f) return {};
  return {
    title: `${f.name} pumps`,
    description: f.intro,
    alternates: { canonical: `/products/${f.slug}` },
  };
}

export default async function FamilyPage({ params }: PageProps<"/products/[family]">) {
  const family = getFamily((await params).family);
  if (!family) notFound();
  const items = productsIn(family.slug);
  return (
    <>
      <PageHero title={family.name} lead={family.intro} crumbs={[{ href: "/products", label: "Products" }, { label: family.name }]} />
      <FamilyListing family={family} items={items} />
    </>
  );
}
