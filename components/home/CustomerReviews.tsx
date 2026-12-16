"use client";

import { useState } from "react";
import SafeImage from "@/components/common/SafeImage";

type Review = {
  id: number;
  name: string;
  city: string;
  rating: number;
  text: string;
  image?: string;
};

const reviews: Review[] = [
  {
    id: 1,
    name: "Fatima S.",
    city: "Mumbai",
    rating: 5,
    text: "Absolutely stunning quality! The fabric is so premium and the embroidery work is flawless. Got so many compliments at my cousin's wedding. Will definitely order again!",
    image: "/reviews/review1.jpg",
  },
  {
    id: 2,
    name: "Ayesha K.",
    city: "Delhi",
    rating: 5,
    text: "Best ethnic wear I've bought online. The stitching is perfect and it fits exactly as described. Khatoon Collection never disappoints!",
    image: "/reviews/review2.jpg",
  },
  {
    id: 3,
    name: "Zainab M.",
    city: "Hyderabad",
    rating: 5,
    text: "Ordered the premium Pakistani suit and it exceeded my expectations. The color is exactly as shown. Fast delivery too! Highly recommended.",
    image: "/reviews/review3.jpg",
  },
  {
    id: 4,
    name: "Noor A.",
    city: "Bangalore",
    rating: 5,
    text: "The party wear collection is absolutely gorgeous. I've been a loyal customer for over a year now. The quality is consistently amazing!",
    image: "/reviews/review4.jpg",
  },
  {
    id: 5,
    name: "Rukhsar P.",
    city: "Pune",
    rating: 5,
    text: "Wonderful customer service on WhatsApp. They helped me choose the perfect outfit for Eid. The suit arrived before the promised date!",
    image: "/reviews/review5.jpg",
  },
  {
    id: 6,
    name: "Mariam J.",
    city: "Lucknow",
    rating: 4,
    text: "Great value for money. The daily wear collection is perfect for everyday use. Comfortable fabric and beautiful prints.",
    image: "/reviews/review6.jpg",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-yellow-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function CustomerReviews() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? reviews : reviews.slice(0, 4);

  return (
    <section className="w-full bg-[#fdf8f5] py-14 md:py-20">
      <div className="mx-auto max-w-[1400px] px-4">
        <div className="text-center mb-10">
          <span className="text-[11px] tracking-[0.25em] text-[#f57bb4] uppercase font-bold block mb-2">
            Real Customer Love
          </span>
          <h2 className="font-serif text-[24px] sm:text-[34px] tracking-[0.08em] text-black">
            What Our Customers Say
          </h2>
          <p className="mt-2 text-sm text-gray-500 max-w-lg mx-auto">
            Join thousands of happy customers who trust Khatoon Collection for premium ethnic wear
          </p>
          <div className="w-12 h-0.5 bg-[#f57bb4] mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visible.map((r) => (
            <div
              key={r.id}
              className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-50"
            >
              {r.image && (
                <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-4 bg-gray-100">
                  <SafeImage
                    src={r.image}
                    alt={`Review by ${r.name}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <StarRating rating={r.rating} />
              <p className="mt-3 text-[13px] text-gray-700 leading-relaxed line-clamp-4">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#f57bb4]/10 flex items-center justify-center text-[#f57bb4] text-xs font-bold">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{r.name}</div>
                  <div className="text-xs text-gray-500">{r.city}</div>
                </div>
                <div className="ml-auto">
                  <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                    Verified Buyer
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {reviews.length > 4 && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="border-2 border-[#f57bb4] text-[#f57bb4] hover:bg-[#f57bb4] hover:text-white px-8 py-2.5 text-[12px] font-bold tracking-[0.15em] uppercase transition duration-300 rounded-full"
            >
              {showAll ? "Show Less" : "View All Reviews"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
