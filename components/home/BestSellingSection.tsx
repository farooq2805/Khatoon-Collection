/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import productGroups from "@/config/productGroups.json";
import { useCart } from "@/context/CartContext";

const API_BASE = "https://api.khatooncollection.in/api";

type SizeVariant = {
  id: number;
  size: string;
  weight: string | null;
  price: number;
  discountPrice: number | null;
  effectivePrice: number;
  stockQuantity: number;
  sku: string;
};

type ColorGroup = {
  color: string;
  colorHex: string | null;
  colorImageUrl: string | null;
  sizes: SizeVariant[];
};

type Product = {
  id: number;
  name: string;
  slug: string;
  imageUrl: string | null;
  mainImageUrl: string | null;
  createdAt?: string;
  price: number;
  discountPrice: number | null;
  category?: { id: number; name: string; slug: string } | string;
  productType?: string;
  colors?: ColorGroup[];
  colorSiblings?: any[];
  variants?: any[];
};

const COLOR_MAP: Record<string, string> = {
  red: "#dc2626", wine: "#722f37", maroon: "#800000", burgundy: "#800020",
  rose: "#e11d48", pink: "#ec4899", peach: "#fdb899", coral: "#ff6f61",
  orange: "#f97316", mustard: "#e3a857", yellow: "#eab308", gold: "#d4a017",
  green: "#16a34a", olive: "#6b8e23", teal: "#0d9488", mint: "#98ff98",
  blue: "#2563eb", navy: "#1e3a5f", royal: "#1e40af", sky: "#0ea5e9",
  purple: "#9333ea", plum: "#8b2252", lavender: "#b57edc", violet: "#7c3aed",
  black: "#1a1a1a", white: "#f8f8f8", cream: "#fffdd0", ivory: "#fffff0",
  beige: "#f5f0dc", grey: "#6b7280", gray: "#6b7280", silver: "#c0c0c0",
  brown: "#7c5c3c", tan: "#d2b48c", rust: "#b7410e", copper: "#b87333",
  magenta: "#c850c0", deep: "#1a1a2e",
};

function resolveColorHex(color: string, hex: string | null): string {
  if (hex) return hex;
  const lower = color.toLowerCase();
  for (const [key, val] of Object.entries(COLOR_MAP)) {
    if (lower.includes(key)) return val;
  }
  return "#b0b0b0";
}

const INR = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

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
  if (p.colors?.length) {
    const firstSize = p.colors[0]?.sizes?.[0];
    if (firstSize) return Number(firstSize.effectivePrice ?? firstSize.discountPrice ?? firstSize.price);
  }
  return Number(p.discountPrice ?? p.price);
}

function getOriginalPrice(p: Product) {
  if (p.colors?.length) {
    const firstSize = p.colors[0]?.sizes?.[0];
    if (firstSize) return Number(firstSize.price);
  }
  return Number(p.price);
}

function getAllSizes(p: Product): string[] {
  if (!p.colors?.length) return [];
  const sizes = new Set<string>();
  for (const c of p.colors) {
    for (const s of c.sizes) {
      if (s.size && s.stockQuantity > 0) sizes.add(s.size);
    }
  }
  return [...sizes];
}

function getColorList(p: Product): { name: string; hex: string }[] {
  if (!p.colors?.length) return [];
  return p.colors.map((c) => ({
    name: c.color,
    hex: resolveColorHex(c.color, c.colorHex),
  }));
}

function getSku(p: Product): string {
  if (p.colors?.length) {
    const firstSku = p.colors[0]?.sizes?.[0]?.sku;
    if (firstSku) {
      const digits = firstSku.replace(/\D/g, "");
      if (digits.length >= 4) return digits.slice(-4);
      if (digits.length > 0) return digits.padStart(4, "0");
    }
  }
  return String(p.id).slice(-4).padStart(4, "0");
}

function getCategoryLabel(p: Product): string {
  if (p.category && typeof p.category === "object" && p.category.name) return p.category.name;
  if (typeof p.category === "string") return p.category;
  if (p.productType) return p.productType;
  return "Ethnic Wear";
}

function findVariantId(p: Product, selectedSize: string | null, selectedColor: string | null): SizeVariant | null {
  if (!p.colors?.length) return null;
  if (selectedColor && selectedSize) {
    const colorGroup = p.colors.find((c) => c.color === selectedColor);
    if (colorGroup) {
      const sv = colorGroup.sizes.find((s) => s.size === selectedSize && s.stockQuantity > 0);
      if (sv) return sv;
    }
  }
  if (selectedSize) {
    for (const c of p.colors) {
      const sv = c.sizes.find((s) => s.size === selectedSize && s.stockQuantity > 0);
      if (sv) return sv;
    }
  }
  if (selectedColor) {
    const colorGroup = p.colors.find((c) => c.color === selectedColor);
    if (colorGroup?.sizes?.[0]) return colorGroup.sizes[0];
  }
  return p.colors[0]?.sizes?.[0] || null;
}

export default function BestSellingSection({ initialData }: { initialData?: Product[] }) {
  const [products, setProducts] = useState<Product[]>(initialData || []);
  const [loading, setLoading] = useState(!initialData);
  const [quickBuy, setQuickBuy] = useState<Product | null>(null);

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
        console.log("BestSellingSection load error", e);
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => { alive = false; };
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
        if (seenGroupIds.has(String(repId))) continue;
        seenGroupIds.add(String(repId));
      }
      out.push(p);
    }
    return out;
  }, [products]);

  const bestSellers = useMemo(() => {
    const arr = [...filteredProducts];
    const hasCreatedAt = arr.some((p) => typeof p.createdAt === "string");
    if (hasCreatedAt) {
      arr.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
    } else {
      arr.sort((a, b) => Number(b.id) - Number(a.id));
    }
    return arr.slice(0, 8);
  }, [filteredProducts]);

  return (
    <>
      <section className="w-full bg-white py-8 md:py-16">
        <div className="mx-auto max-w-[1400px] px-3 md:px-4">
          <div className="text-center mb-6 md:mb-10">
            <span className="text-[10px] md:text-[11px] tracking-[0.25em] text-[#f57bb4] uppercase font-bold block mb-1.5">
              Loved by Thousands
            </span>
            <h2 className="font-serif text-[20px] sm:text-[34px] tracking-[0.08em] text-black">
              Best Sellers
            </h2>
            <div className="w-10 md:w-12 h-0.5 bg-[#f57bb4] mx-auto mt-2 md:mt-3" />
          </div>

          {loading ? (
            <div className="py-10 text-center text-sm text-gray-400">Loading...</div>
          ) : bestSellers.length === 0 ? (
            <div className="py-10 text-center text-sm text-gray-400">No products found.</div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-5">
              {bestSellers.map((p) => (
                <ProductCard key={p.id} product={p} onQuickBuy={setQuickBuy} />
              ))}
            </div>
          )}

          <div className="mt-10 flex justify-center">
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

      {quickBuy && <QuickBuySidebar product={quickBuy} onClose={() => setQuickBuy(null)} />}
    </>
  );
}

function ProductCard({ product, onQuickBuy }: { product: Product; onQuickBuy: (p: Product) => void }) {
  const img = pickMainImage(product);
  const price = getBestPrice(product);
  const originalPrice = getOriginalPrice(product);
  const hasDiscount = price < originalPrice;
  const discountPercent = hasDiscount
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const colors = getColorList(product);
  const sizes = getAllSizes(product);
  const sku = getSku(product);
  const category = getCategoryLabel(product);
  const [wishlist, setWishlist] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const { addToCart, setMiniCartOpen } = useCart();
  const router = useRouter();

  const handleAddToCart = useCallback(async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (sizes.length > 0 && !selectedSize) {
      onQuickBuy(product);
      return;
    }
    const variant = findVariantId(product, selectedSize, null);
    if (!variant) {
      router.push(`/products/${product.slug}`);
      return;
    }
    await addToCart(variant.id, 1, {
      productId: product.id,
      name: product.name,
      price: variant.effectivePrice ?? variant.discountPrice ?? variant.price,
      mrp: variant.price,
      imageUrl: img,
      variant: { size: variant.size || undefined },
    });
    setMiniCartOpen(true);
  }, [selectedSize, sizes, product, addToCart, setMiniCartOpen, img, onQuickBuy, router]);

  const handleBuyNow = useCallback(async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (sizes.length > 0 && !selectedSize) {
      onQuickBuy(product);
      return;
    }
    const variant = findVariantId(product, selectedSize, null);
    if (!variant) {
      router.push(`/products/${product.slug}`);
      return;
    }
    await addToCart(variant.id, 1, {
      productId: product.id,
      name: product.name,
      price: variant.effectivePrice ?? variant.discountPrice ?? variant.price,
      mrp: variant.price,
      imageUrl: img,
      variant: { size: variant.size || undefined },
    });
    router.push("/checkout");
  }, [selectedSize, sizes, product, addToCart, img, onQuickBuy, router]);

  return (
    <div className="w-full bg-white rounded-xl md:rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-500 group relative">
      {/* Image */}
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative w-full aspect-[4/5] md:aspect-[3/4] bg-[#faf8f6] overflow-hidden">
          <Image
            src={img}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Wishlist */}
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setWishlist(!wishlist); }}
            className="absolute top-2 right-2 md:top-3 md:right-3 w-7 h-7 md:w-9 md:h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-300 z-10"
          >
            <svg className={`w-[18px] h-[18px] transition-colors duration-300 ${wishlist ? "text-red-500 fill-red-500" : "text-gray-400"}`} viewBox="0 0 24 24" fill={wishlist ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          {/* Discount badge */}
          {discountPercent > 0 && (
            <span className="absolute top-2 left-2 md:top-3 md:left-3 bg-[#f57bb4] text-white text-[8px] md:text-[10px] font-bold px-1.5 md:px-2.5 py-0.5 md:py-1 rounded-full shadow-sm">
              {discountPercent}% OFF
            </span>
          )}
        </div>
      </Link>

      {/* Product info */}
      <div className="p-2.5 md:p-4">
        {/* SKU badge */}
        <div className="mb-1">
          <span className="text-[8px] md:text-[10px] font-bold tracking-wider text-[#f57bb4] bg-pink-50 px-1.5 md:px-2 py-0.5 rounded-full">
            {sku}
          </span>
        </div>

        {/* Name */}
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-[12px] md:text-[14px] text-gray-900 font-semibold line-clamp-1 leading-snug hover:text-[#f57bb4] transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="text-[14px] md:text-[18px] font-bold text-gray-900">{INR(price)}</span>
          {hasDiscount && (
            <span className="text-[10px] md:text-[11px] text-gray-400 line-through">{INR(originalPrice)}</span>
          )}
        </div>

        {/* Colors */}
        {colors.length > 0 && (
          <div className="mt-2 md:mt-3">
            <span className="text-[8px] md:text-[9px] font-bold tracking-[0.15em] text-gray-400 uppercase block mb-1">Colors</span>
            <div className="flex items-center gap-1">
              {colors.slice(0, 5).map((c: { name: string; hex: string }, i: number) => (
                <span
                  key={i}
                  className="w-4 h-4 md:w-5 md:h-5 rounded-full border-2 border-white shadow-sm ring-1 ring-gray-200 hover:ring-[#f57bb4] transition-all cursor-pointer"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
              {colors.length > 5 && (
                <span className="text-[8px] text-gray-400 font-medium ml-0.5">+{colors.length - 5}</span>
              )}
            </div>
          </div>
        )}

        {/* Sizes */}
        {sizes.length > 0 && (
          <div className="mt-2 md:mt-3">
            <span className="text-[8px] md:text-[9px] font-bold tracking-[0.15em] text-gray-400 uppercase block mb-1">Sizes</span>
            <div className="flex flex-wrap gap-1">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={(e) => { e.preventDefault(); setSelectedSize(selectedSize === s ? null : s); }}
                  className={`min-w-[28px] md:min-w-[36px] h-[24px] md:h-[30px] px-1.5 md:px-2 text-[9px] md:text-[11px] font-semibold rounded border transition-all duration-200 ${
                    selectedSize === s
                      ? "bg-[#f57bb4] text-white border-[#f57bb4] shadow-sm"
                      : "bg-white text-gray-600 border-gray-200 hover:border-[#f57bb4] hover:text-[#f57bb4]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="mt-2.5 md:mt-4 flex gap-1.5 md:gap-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 flex items-center justify-center gap-1 bg-white border border-[#f57bb4] md:border-2 text-[#f57bb4] text-[9px] md:text-[11px] font-bold uppercase tracking-wider py-2 md:py-2.5 rounded-md md:rounded-lg hover:bg-pink-50 active:scale-[0.97] transition-all duration-200"
          >
            <svg className="w-3 h-3 md:w-3.5 md:h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            <span className="hidden sm:inline">Add to </span>Cart
          </button>
          <button
            onClick={handleBuyNow}
            className="flex-1 flex items-center justify-center bg-[#f57bb4] text-white text-[9px] md:text-[11px] font-bold uppercase tracking-wider py-2 md:py-2.5 rounded-md md:rounded-lg hover:bg-[#d35a9a] active:scale-[0.97] transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

function QuickBuySidebar({ product, onClose }: { product: Product; onClose: () => void }) {
  const img = pickMainImage(product);
  const price = getBestPrice(product);
  const originalPrice = getOriginalPrice(product);
  const hasDiscount = price < originalPrice;
  const sizes = getAllSizes(product);
  const colors = getColorList(product);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(colors[0]?.name || null);
  const [adding, setAdding] = useState(false);
  const { addToCart } = useCart();
  const router = useRouter();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleAdd = useCallback(async (goCheckout: boolean) => {
    if (sizes.length > 0 && !selectedSize) return;
    const variant = findVariantId(product, selectedSize, selectedColor);
    if (!variant) return;
    setAdding(true);
    try {
      await addToCart(variant.id, 1, {
        productId: product.id,
        name: product.name,
        price: variant.effectivePrice ?? variant.discountPrice ?? variant.price,
        mrp: variant.price,
        imageUrl: img,
        variant: { size: variant.size || undefined, color: selectedColor || undefined },
      });
      onClose();
      if (goCheckout) router.push("/checkout");
    } finally {
      setAdding(false);
    }
  }, [selectedSize, selectedColor, sizes, product, addToCart, img, onClose, router]);

  return (
    <div className="fixed inset-0 z-[999] flex">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Sidebar */}
      <div className="absolute right-0 top-0 h-full w-full max-w-[460px] bg-white shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-[15px] font-bold tracking-wide uppercase text-gray-900">Quick Buy</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
            <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <div className="flex gap-5">
            {/* Product image */}
            <div className="w-[140px] h-[180px] relative rounded-xl overflow-hidden bg-[#faf8f6] flex-shrink-0">
              <Image src={img} alt={product.name} fill className="object-cover" sizes="140px" />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <span className="text-[9px] font-bold tracking-[0.15em] text-gray-400 uppercase">{getCategoryLabel(product)}</span>
              <h4 className="text-[16px] font-bold text-gray-900 mt-1 leading-snug">{product.name}</h4>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-[20px] font-bold text-gray-900">{INR(price)}</span>
                {hasDiscount && (
                  <span className="text-[13px] text-gray-400 line-through">{INR(originalPrice)}</span>
                )}
              </div>
              <span className="text-[10px] font-medium text-[#f57bb4] bg-pink-50 px-2 py-0.5 rounded-full mt-2 inline-block">{getSku(product)}</span>
            </div>
          </div>

          {/* Color selector */}
          {colors.length > 0 && (
            <div className="mt-6">
              <span className="text-[11px] font-bold tracking-[0.15em] text-gray-500 uppercase block mb-3">
                Select Color {selectedColor && <span className="text-[#f57bb4] normal-case tracking-normal font-medium">— {selectedColor}</span>}
              </span>
              <div className="flex flex-wrap gap-2.5">
                {colors.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(selectedColor === c.name ? null : c.name)}
                    className={`w-9 h-9 rounded-full border-2 transition-all duration-200 ${
                      selectedColor === c.name ? "border-[#f57bb4] ring-2 ring-pink-200 scale-110" : "border-gray-200 hover:border-gray-400"
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size selector */}
          {sizes.length > 0 && (
            <div className="mt-6">
              <span className="text-[11px] font-bold tracking-[0.15em] text-gray-500 uppercase block mb-3">
                Select Size {!selectedSize && <span className="text-red-400 normal-case tracking-normal font-medium">— Please select</span>}
              </span>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(selectedSize === s ? null : s)}
                    className={`min-w-[52px] h-[42px] px-4 text-[13px] font-semibold rounded-lg border-2 transition-all duration-200 ${
                      selectedSize === s
                        ? "bg-[#f57bb4] text-white border-[#f57bb4] shadow-md scale-105"
                        : "bg-white text-gray-700 border-gray-200 hover:border-[#f57bb4] hover:text-[#f57bb4]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="border-t border-gray-100 px-6 py-4 space-y-3">
          <button
            onClick={() => handleAdd(false)}
            disabled={adding || (sizes.length > 0 && !selectedSize)}
            className="w-full flex items-center justify-center gap-2 border-2 border-[#f57bb4] text-[#f57bb4] text-[13px] font-bold uppercase tracking-wider py-3.5 rounded-xl hover:bg-pink-50 active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            {adding ? "Adding..." : "Add to Cart"}
          </button>
          <button
            onClick={() => handleAdd(true)}
            disabled={adding || (sizes.length > 0 && !selectedSize)}
            className="w-full flex items-center justify-center bg-[#f57bb4] text-white text-[13px] font-bold uppercase tracking-wider py-3.5 rounded-xl hover:bg-[#d35a9a] active:scale-[0.98] transition-all shadow-md hover:shadow-lg disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {adding ? "Processing..." : "Buy Now — Checkout"}
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
}
