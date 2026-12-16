/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import productGroups from "@/config/productGroups.json";

// const API_BASE = "http://localhost:6001/api";
const API_BASE = "https://api.khatooncollection.in/api";

type Variant = {
  id: number;
  weight: string | null;
  size: string | null;
  color: string | null;
  colorHex: string | null;
  price: number;
  discountPrice: number | null;
  effectivePrice: number;
  stockQuantity: number;
  sku: string;
};

type Product = {
  id: number;
  name: string;
  slug: string;
  imageUrl: string | null;
  mainImageUrl: string | null;
  createdAt?: string; // if backend sends it (recommended)
  price: number;
  discountPrice: number | null;
  variants: Variant[];
};

const INR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);

function isCategoryImage(url?: string | null): boolean {
  if (!url) return false;
  return (
    url.includes("/uploads/categories/") ||
    url.includes("/uploads/banners/") ||
    url.includes("/uploads/system/")
  );
}

function pickMainImage(p: Product) {
  const url = p.mainImageUrl || p.imageUrl;
  if (url && !isCategoryImage(url)) return url;
  return "/placeholder.png";
}

function getBestPrice(p: Product) {
  const v = p.variants?.[0];
  if (v) return Number(v.effectivePrice ?? v.discountPrice ?? v.price);
  return Number(p.discountPrice ?? p.price);
}

export default function NewArrivalsSection({ initialData }: { initialData?: Product[] }) {
  const [products, setProducts] = useState<Product[]>(initialData || []);
  const [loading, setLoading] = useState(!initialData);

  useEffect(() => {
    if (initialData) return;

    let alive = true;
    async function load() {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE}/publicproducts`, { cache: "no-store" });
        const json = await res.json();
        const list = Array.isArray(json?.data) ? (json.data as Product[]) : [];
        if (!alive) return;
        setProducts(list);
      } catch (e) {
        console.log("❌ NewArrivalsSection load error", e);
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, [initialData]);

  const filteredProducts = useMemo(() => {
    const seenGroupIds = new Set<string>();
    const out: Product[] = [];
    
    for (const p of products) {
      const pIdStr = String(p.id);
      const siblings = (productGroups as Record<string, any>)[pIdStr];
      
      if (siblings && siblings.length > 0) {
        const siblingIds = siblings.map((s: any) => Number(s.id));
        const repId = Math.min(...siblingIds);
        
        if (seenGroupIds.has(String(repId))) {
          continue;
        }
        seenGroupIds.add(String(repId));
      }
      out.push(p);
    }
    return out;
  }, [products]);

  // ✅ New Arrivals: prefer createdAt desc if available, else fallback to latest IDs
  const newArrivals = useMemo(() => {
    const arr = [...filteredProducts];

    const hasCreatedAt = arr.some((p) => typeof p.createdAt === "string");
    if (hasCreatedAt) {
      arr.sort((a, b) => {
        const ad = new Date(a.createdAt || 0).getTime();
        const bd = new Date(b.createdAt || 0).getTime();
        return bd - ad;
      });
    } else {
      // fallback (not perfect, but works)
      arr.sort((a, b) => Number(b.id) - Number(a.id));
    }

    // screenshot shows 8 items-ish
    return arr.slice(0, 8);
  }, [filteredProducts]);

  return (
    <section className="w-full bg-white py-10 md:py-14">
      <div className="mx-auto max-w-[1400px] px-4">
        <div className="text-center mb-8">
          <span className="text-[11px] tracking-[0.25em] text-[#f57bb4] uppercase font-bold block mb-2">
            Loved by Thousands
          </span>
          <h2 className="font-serif text-[24px] sm:text-[34px] tracking-[0.08em] text-black">
            Best Sellers
          </h2>
          <div className="w-12 h-0.5 bg-[#f57bb4] mx-auto mt-3" />
        </div>

        <div className="mt-2">
          {loading ? (
            <div className="py-10 text-center text-sm text-gray-500">Loading...</div>
          ) : newArrivals.length === 0 ? (
            <div className="py-10 text-center text-sm text-gray-500">No products found.</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {newArrivals.map((p) => (
                <ProductTile key={String(p.id)} product={p} />
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/products?sort=bestselling"
            className="inline-flex items-center gap-2 border-2 border-black text-black px-8 py-2.5 text-[12px] font-bold tracking-[0.15em] uppercase hover:bg-black hover:text-white transition-all duration-300 rounded-full"
          >
            View All
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProductTile({ product }: { product: Product }) {
  const img = pickMainImage(product);
  const price = getBestPrice(product);
  const originalPrice = Number(product.price);
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((originalPrice - Number(product.discountPrice)) / originalPrice) * 100)
    : 0;

  const siblings = (productGroups as Record<string, any>)[String(product.id)] || [];

  return (
    <div className="w-full bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative w-full aspect-[3/4] bg-[#f6f6f6] overflow-hidden">
          <Image
            src={img}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, 25vw"
            priority={false}
          />
          {discountPercent > 0 && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              {discountPercent}% OFF
            </span>
          )}
        </div>
      </Link>

      <div className="p-3">
        <Link href={`/products/${product.slug}`}>
          <div className="text-[12px] md:text-[13px] text-gray-800 line-clamp-2 font-medium leading-tight min-h-[32px]">
            {product.name}
          </div>
        </Link>

        {siblings.length > 0 && (
          <div className="mt-1.5 flex items-center gap-1">
            {siblings.slice(0, 4).map((s: any) => (
              <span
                key={s.id}
                className="w-4 h-4 rounded-full border border-gray-200"
                style={{ backgroundColor: s.hex || "#ccc" }}
                title={s.color}
              />
            ))}
            {siblings.length > 4 && (
              <span className="text-[9px] text-gray-400 ml-0.5">+{siblings.length - 4}</span>
            )}
          </div>
        )}

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-[14px] md:text-[16px] font-bold text-gray-900">{INR(price)}</span>
          {hasDiscount && (
            <span className="text-[11px] text-gray-400 line-through">{INR(originalPrice)}</span>
          )}
        </div>

        <div className="mt-3 flex gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="flex-1 flex items-center justify-center gap-1 bg-white border-2 border-[#f57bb4] text-[#f57bb4] text-[10px] font-bold uppercase tracking-wider py-2 rounded-lg hover:bg-[#f57bb4]/5 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            Cart
          </Link>
          <Link
            href={`/products/${product.slug}`}
            className="flex-1 flex items-center justify-center bg-[#f57bb4] text-white text-[10px] font-bold uppercase tracking-wider py-2 rounded-lg hover:bg-[#d35a9a] transition-colors"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </div>
  );
}
