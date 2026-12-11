"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "./Icons";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  const go = (n: number) => setI((n + images.length) % images.length);
  return (
    <div className="relative">
      <div className="relative aspect-square w-full">
        {images.map((src, n) => (
          <Image
            key={src}
            src={src}
            alt={n === 0 ? alt : `${alt}, view ${n + 1}`}
            fill
            priority={n === 0}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={`object-contain drop-shadow-[0_40px_60px_rgb(6_30_59/0.5)] transition-opacity duration-500 ${
              n === i ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      {images.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => go(i - 1)}
            aria-label="Previous image"
            className="grid size-10 place-items-center rounded-full border border-white/40 hover:border-green hover:text-green"
          >
            <ChevronLeft width={18} height={18} />
          </button>
          <div className="flex gap-2">
            {images.map((src, n) => (
              <button
                key={src}
                type="button"
                onClick={() => setI(n)}
                aria-label={`Show image ${n + 1}`}
                aria-current={n === i}
                className="group grid h-6 min-w-6 place-items-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all ${n === i ? "w-8 bg-green" : "w-1.5 bg-white/40 group-hover:bg-white"}`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(i + 1)}
            aria-label="Next image"
            className="grid size-10 place-items-center rounded-full border border-white/40 hover:border-green hover:text-green"
          >
            <ChevronRight width={18} height={18} />
          </button>
        </div>
      )}
    </div>
  );
}
