/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SafeImage from "@/components/common/SafeImage";

type Category = {
  id: number;
  name: string;
  slug: string;
  imageUrl?: string | null;
};

const FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
  <svg xmlns='http://www.w3.org/2000/svg' width='600' height='800'>
    <rect width='100%' height='100%' fill='#f3f4f6'/>
    <text x='50%' y='52%' dominant-baseline='middle' text-anchor='middle'
      font-family='Arial' font-size='32' fill='#9ca3af'>No Image</text>
  </svg>`);

const PREMIUM_NAMES: Record<string, string> = {
  "Daily Wear": "Everyday Elegance",
  "Premium Daily wear": "Signature Daily Wear",
  "Premium Daily Wear": "Signature Daily Wear",
  "Mausummery Collection": "Mausummery Luxe",
  "Premium Rayon Suit": "Rayon Elegance",
  "Cord-set & Kaftan Collection": "Co-Ord & Kaftan Studio",
  "Cord-Set & Kaftan": "Co-Ord & Kaftan Studio",
  "Farshi Collection": "Royal Farshi Edit",
  "Viral Suit": "Trending Now",
  "Premium Branded Collection": "Designer Labels",
  "Plus Size": "Curated Plus Size",
  "Party Wear": "Party Wear Edit",
};

function getPremiumName(name: string): string {
  return PREMIUM_NAMES[name] || name;
}

export default function CategoryStrip({ initialData }: { initialData?: Category[] }) {
  const [cats, setCats] = useState<Category[]>(initialData || []);
  const [loading, setLoading] = useState(!initialData);

  useEffect(() => {
    if (initialData) return;
    async function load() {
      try {
        const res = await fetch("https://api.khatooncollection.in/api/categories");
        const json = await res.json();
        setCats(Array.isArray(json?.data) ? json.data : []);
      } catch (e) {
        console.log("categories fetch error", e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [initialData]);

  return (
    <section className="w-full bg-white py-10 md:py-14">
      <div className="mx-auto max-w-[1400px] px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="font-serif text-[24px] sm:text-[34px] tracking-[0.06em] text-black">
            Shop By Category
          </h2>
          <div className="w-12 h-[3px] bg-[#f57bb4] mx-auto mt-3" />
          <p className="text-gray-500 text-[13px] sm:text-[14px] mt-3 tracking-wide">
            Explore our curated collections of premium ethnic wear
          </p>
        </div>

        {/* Grid: 2 cols on mobile, 3 on tablet, 4-6 on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-gray-100 animate-pulse"
                />
              ))
            : cats.slice(0, 12).map((c) => (
                <Link
                  key={c.id}
                  href={`/category/${c.slug}`}
                  className="group relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-gray-100"
                  aria-label={c.name}
                >
                  <SafeImage
                    src={c.imageUrl || FALLBACK}
                    alt={c.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Bottom gradient */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />

                  {/* Category label — pill style like competitor */}
                  <div className="absolute inset-x-0 bottom-0 flex justify-center pb-4">
                    <span className="bg-white/90 backdrop-blur-sm text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.15em] text-[#6B1D2F] px-4 py-2 rounded-full shadow-sm">
                      {getPremiumName(c.name)}
                    </span>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
}
