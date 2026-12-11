import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/content/products";

/** Product tile as on ducapump.com: image, blue bar + name, two key figures. */
export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-line transition-[box-shadow,translate,--tw-ring-color] duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgb(6_30_59/0.5)] hover:ring-royal/30"
    >
      <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-white to-mist">
        <span aria-hidden className="absolute inset-x-[15%] bottom-[12%] h-[18%] rounded-[50%] bg-royal/0 blur-2xl transition-colors duration-700 group-hover:bg-royal/15" />
        <Image
          src={product.images[0]}
          alt={product.fullName}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 90vw"
          className="object-contain p-8 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:-translate-y-2 group-hover:scale-[1.06]"
        />
      </div>
      <div className="flex flex-1 flex-col px-6 pt-5 pb-6">
        <p className="flex items-center gap-3 text-xl font-bold tracking-tight text-ink">
          <span className="h-6 w-1.5 rounded-sm bg-royal transition-[height,background-color] duration-500 group-hover:h-7 group-hover:bg-green" aria-hidden />
          {product.name}
        </p>
        <dl className="mt-6 grid grid-cols-2 gap-4">
          {product.stats.map((s) => (
            <div key={s.label}>
              <dt className="text-xs text-muted">{s.label}</dt>
              <dd className="mt-1 text-2xl font-bold tracking-tight text-ink">
                {s.value}
                <span className="ml-1 text-xs font-normal text-muted">{s.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Link>
  );
}
