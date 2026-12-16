"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

type Review = {
  id: number;
  name: string;
  city: string;
  rating: number;
  text: string;
  product: string;
  verified: boolean;
  platform: "whatsapp" | "instagram";
};

const reviews: Review[] = [
  {
    id: 1,
    name: "Happy Customer",
    city: "Mumbai",
    rating: 5,
    text: "Really happy with my purchase from the Khatoon Collection. The dress is great quality, and you can tell a lot of care went into the design and finishing. Definitely a solid find.",
    product: "Pink & Black Suit Set",
    verified: true,
    platform: "whatsapp",
  },
  {
    id: 2,
    name: "Loyal Customer",
    city: "Delhi",
    rating: 5,
    text: "I received the dress... you never disappointed me. The dress is extremely beautiful and elegant. The courier service was smooth. Didn't expect to receive the parcel within 3-4 days of my order. Received it so early! Thank you Khatoon Collection, happy shopping from you as always.",
    product: "Embroidered Cord Set",
    verified: true,
    platform: "whatsapp",
  },
  {
    id: 3,
    name: "First-Time Buyer",
    city: "Hyderabad",
    rating: 5,
    text: "Assalamualaikum... parcel mil gaya. Bhot khubsurat joda hai, Alhamdulillah! Pahli baar aap se shopping ki hoon aur experience bhot accha raha. The outfit is absolutely gorgeous!",
    product: "Premium Embroidered Suit",
    verified: true,
    platform: "whatsapp",
  },
  {
    id: 4,
    name: "Repeat Customer",
    city: "Pune",
    rating: 5,
    text: "Bhai suit pyara lag raha hai! The viral cord set is even more beautiful in person. The quality and craftsmanship is unmatched. Already planning my next order!",
    product: "Viral Cord Set",
    verified: true,
    platform: "instagram",
  },
  {
    id: 5,
    name: "Satisfied Buyer",
    city: "Bangalore",
    rating: 5,
    text: "Pre-booking karke intezaar karne walon ka special thanks! The wait was totally worth it. The fabric quality is premium and the embroidery work is stunning. Best ethnic wear I've found online.",
    product: "Pre-Booking Special",
    verified: true,
    platform: "instagram",
  },
  {
    id: 6,
    name: "Happy Shopper",
    city: "Lucknow",
    rating: 5,
    text: "Allah paak apke business me bahaut kamiyabi ata farmaye! The quality speaks for itself. I keep coming back because every piece is handcrafted with such care and love. Highly recommend!",
    product: "Designer Collection",
    verified: true,
    platform: "whatsapp",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 ${i < rating ? "text-amber-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function PlatformBadge({ platform }: { platform: "whatsapp" | "instagram" }) {
  if (platform === "whatsapp") {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-medium text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
        </svg>
        WhatsApp
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">
      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
      Instagram
    </span>
  );
}

export default function CustomerReviews() {
  return (
    <section className="w-full bg-[#fdf8f5] py-14 md:py-20 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-[11px] tracking-[0.25em] text-[#f57bb4] uppercase font-bold block mb-2">
            Real Customer Love
          </span>
          <h2 className="font-serif text-[24px] sm:text-[34px] tracking-[0.08em] text-black">
            What Our Customers Say
          </h2>
          <p className="mt-2 text-sm text-gray-500 max-w-lg mx-auto">
            Real reviews from real customers — straight from WhatsApp and Instagram
          </p>
          <div className="w-12 h-0.5 bg-[#f57bb4] mx-auto mt-4" />
        </div>

        {/* Trust stats */}
        <div className="flex items-center justify-center gap-6 sm:gap-10 mb-10">
          <div className="text-center">
            <div className="text-[28px] sm:text-[36px] font-serif font-bold text-black">10K+</div>
            <div className="text-[11px] sm:text-[12px] text-gray-500 tracking-wider uppercase">Happy Customers</div>
          </div>
          <div className="w-px h-10 bg-gray-200" />
          <div className="text-center">
            <div className="text-[28px] sm:text-[36px] font-serif font-bold text-black">4.9</div>
            <div className="text-[11px] sm:text-[12px] text-gray-500 tracking-wider uppercase">Avg Rating</div>
          </div>
          <div className="w-px h-10 bg-gray-200" />
          <div className="text-center">
            <div className="text-[28px] sm:text-[36px] font-serif font-bold text-black">100%</div>
            <div className="text-[11px] sm:text-[12px] text-gray-500 tracking-wider uppercase">Authentic</div>
          </div>
        </div>

        {/* Reviews slider on mobile, grid on desktop */}
        <div className="hidden md:grid grid-cols-3 gap-5">
          {reviews.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </div>

        {/* Mobile slider */}
        <div className="md:hidden">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={16}
            slidesPerView={1.15}
            centeredSlides
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop
          >
            {reviews.map((r) => (
              <SwiperSlide key={r.id}>
                <ReviewCard review={r} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review: r }: { review: Review }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-50 h-full flex flex-col">
      {/* Top row: stars + platform */}
      <div className="flex items-center justify-between mb-4">
        <StarRating rating={r.rating} />
        <PlatformBadge platform={r.platform} />
      </div>

      {/* Quote */}
      <div className="flex-1">
        <p className="text-[13px] sm:text-[14px] text-gray-700 leading-relaxed italic">
          &ldquo;{r.text}&rdquo;
        </p>
      </div>

      {/* Product tag */}
      <div className="mt-4 mb-4">
        <span className="text-[10px] font-medium text-[#f57bb4] bg-[#f57bb4]/5 px-3 py-1 rounded-full">
          {r.product}
        </span>
      </div>

      {/* Customer info */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#f57bb4] to-[#d35a9a] flex items-center justify-center text-white text-xs font-bold shadow-sm">
          {r.name.charAt(0)}
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold text-gray-900">{r.name}</div>
          <div className="text-[11px] text-gray-400">{r.city}</div>
        </div>
        {r.verified && (
          <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Verified
          </span>
        )}
      </div>
    </div>
  );
}
