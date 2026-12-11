import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <PageHero title="Page not found." lead="The page you are looking for has moved or no longer exists.">
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/products" className="inline-flex h-12 items-center rounded-full bg-green px-6 text-[15px] font-semibold text-ink hover:bg-white">
          Browse products
        </Link>
        <Link href="/" className="inline-flex h-12 items-center rounded-full border border-white/40 px-6 text-[15px] font-semibold hover:border-green hover:text-green">
          Home
        </Link>
      </div>
    </PageHero>
  );
}
