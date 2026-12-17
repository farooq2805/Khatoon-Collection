"use client";

import Link from "next/link";

export default function HeritageBrand() {
  return (
    <section className="w-full bg-white py-14 md:py-20 border-t border-gray-100">
      <div className="mx-auto max-w-[1200px] px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden">
            <img
              src="/store.webp"
              alt="Khatoon Collection Store"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <span className="text-[#C8A45D] text-[10px] tracking-[0.3em] uppercase font-medium">Est. 2020</span>
              <h3 className="font-serif text-[24px] sm:text-[28px] leading-tight tracking-wide mt-1">
                Our Store
              </h3>
              <p className="text-white/70 text-[12px] mt-1">Mumbai, India</p>
            </div>
          </div>

          <div className="text-left">
            <span className="text-[11px] tracking-[0.25em] text-[#f57bb4] uppercase font-bold block mb-3">
              Our Heritage
            </span>
            <h2 className="font-serif text-[26px] sm:text-[36px] tracking-[0.06em] text-black leading-tight">
              Proudly Crafted in India
            </h2>
            <div className="w-12 h-0.5 bg-[#f57bb4] mt-4 mb-6" />

            <p className="text-gray-600 text-[14px] leading-relaxed mb-4">
              At Khatoon Collection, we bring you the finest ethnic wear that
              celebrates the rich heritage of Indian craftsmanship. Every piece in
              our collection is thoughtfully curated from premium designers across
              India, ensuring exceptional quality and authentic designs.
            </p>

            <p className="text-gray-600 text-[14px] leading-relaxed mb-6">
              From intricate embroidery to luxurious fabrics, our suits are a
              perfect blend of tradition and modern elegance. We believe every
              woman deserves to feel special, and our collection is designed to
              make that happen — whether it&apos;s for daily wear, parties, or
              festive occasions.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-[#fdf8f5] rounded-xl p-4 text-center">
                <div className="text-[24px] font-bold text-[#f57bb4]">10K+</div>
                <div className="text-[11px] text-gray-600 uppercase tracking-wider mt-1">Happy Customers</div>
              </div>
              <div className="bg-[#fdf8f5] rounded-xl p-4 text-center">
                <div className="text-[24px] font-bold text-[#f57bb4]">500+</div>
                <div className="text-[11px] text-gray-600 uppercase tracking-wider mt-1">Premium Designs</div>
              </div>
              <div className="bg-[#fdf8f5] rounded-xl p-4 text-center">
                <div className="text-[24px] font-bold text-[#f57bb4]">100%</div>
                <div className="text-[11px] text-gray-600 uppercase tracking-wider mt-1">Original Products</div>
              </div>
              <div className="bg-[#fdf8f5] rounded-xl p-4 text-center">
                <div className="text-[24px] font-bold text-[#f57bb4]">Pan India</div>
                <div className="text-[11px] text-gray-600 uppercase tracking-wider mt-1">Fast Delivery</div>
              </div>
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-black text-white px-8 py-3 text-[12px] font-bold tracking-[0.15em] uppercase hover:bg-gray-800 transition-colors rounded-full"
            >
              Learn More About Us
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
