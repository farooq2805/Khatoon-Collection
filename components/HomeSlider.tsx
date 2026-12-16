"use client";

import { useMemo } from "react";
import Link from "next/link";
import { getOptimizedImageUrl } from "@/lib/cloudinary";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

type SlideOverlay = {
  tag: string;
  heading: string;
  subtitle: string;
  cta: string;
  ctaHref: string;
};

type Slide = {
  desktopImageUrl: string;
  mobileImageUrl: string;
  ctaHref: string;
  overlay?: SlideOverlay;
};

const DEFAULT_OVERLAYS: SlideOverlay[] = [
  {
    tag: "KHATOON COLLECTION",
    heading: "New Arrivals",
    subtitle: "Premium Ethnic Wear",
    cta: "EXPLORE COLLECTION",
    ctaHref: "/products?sort=newest",
  },
  {
    tag: "KHATOON COLLECTION",
    heading: "Best Sellers",
    subtitle: "Most Loved Styles",
    cta: "SHOP NOW",
    ctaHref: "/products?sort=bestselling",
  },
  {
    tag: "KHATOON COLLECTION",
    heading: "Clearance",
    subtitle: "Offer Price Dresses",
    cta: "CLEARANCE SALE",
    ctaHref: "/products?sort=clearance",
  },
];

export default function HomeSlider({ initialData }: { initialData?: any }) {
  const slides = useMemo<Slide[]>(() => {
    if (Array.isArray(initialData) && initialData.length > 0) {
      return initialData.map((item: any, idx: number) => ({
        desktopImageUrl: item.desktopImageUrl || item.imageUrl || "/slider/khatoon_desktop_banner_clean.png",
        mobileImageUrl: item.mobileImageUrl || item.desktopImageUrl || item.imageUrl || "/slider/khatoon_mobile_banner.png",
        ctaHref: item.ctaHref || item.linkUrl || "/products",
        overlay: DEFAULT_OVERLAYS[idx % DEFAULT_OVERLAYS.length],
      }));
    }
    return [
      {
        desktopImageUrl: "/slider/khatoon_desktop_banner_clean.png",
        mobileImageUrl: "/slider/khatoon_mobile_banner.png",
        ctaHref: "/products",
        overlay: DEFAULT_OVERLAYS[0],
      },
    ];
  }, [initialData]);

  if (!slides.length) return null;

  return (
    <>
      <style>{`
        .kc-hero {
          width: 100%;
          height: 100vh;
          margin-top: -102px;
          overflow: hidden;
          position: relative;
        }
        @media (max-width: 1023px) {
          .kc-hero {
            height: 100dvh;
            margin-top: -120px;
          }
        }
        .kc-hero .swiper,
        .kc-hero .swiper-wrapper,
        .kc-hero .swiper-slide {
          height: 100% !important;
          width: 100%;
        }
        .kc-hero .swiper-slide {
          position: relative;
        }
        .kc-hero .swiper-button-prev,
        .kc-hero .swiper-button-next {
          color: white !important;
          width: 48px !important;
          height: 48px !important;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(4px);
          border-radius: 50%;
          transition: all 0.3s;
        }
        .kc-hero .swiper-button-prev:hover,
        .kc-hero .swiper-button-next:hover {
          background: rgba(255,255,255,0.2);
        }
        .kc-hero .swiper-button-prev::after,
        .kc-hero .swiper-button-next::after {
          font-size: 18px !important;
          font-weight: bold;
        }
        .kc-hero .swiper-pagination-bullet {
          background: white !important;
          opacity: 0.5;
          width: 10px;
          height: 10px;
        }
        .kc-hero .swiper-pagination-bullet-active {
          opacity: 1;
          width: 28px;
          border-radius: 5px;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-text-animate {
          animation: slideUp 0.8s ease-out forwards;
        }
        .hero-text-animate-delay-1 {
          animation: slideUp 0.8s ease-out 0.15s forwards;
          opacity: 0;
        }
        .hero-text-animate-delay-2 {
          animation: slideUp 0.8s ease-out 0.3s forwards;
          opacity: 0;
        }
        .hero-text-animate-delay-3 {
          animation: slideUp 0.8s ease-out 0.45s forwards;
          opacity: 0;
        }
      `}</style>

      <div className="kc-hero">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          navigation={slides.length > 1}
          pagination={slides.length > 1 ? { clickable: true } : false}
          autoplay={
            slides.length > 1
              ? { delay: 5000, disableOnInteraction: false }
              : false
          }
          loop={slides.length > 1}
          speed={800}
        >
          {slides.map((slide, index) => {
            const rawMobile = slide.mobileImageUrl || slide.desktopImageUrl || "/slider/khatoon_mobile_banner.png";
            const rawDesktop = slide.desktopImageUrl || "/slider/khatoon_desktop_banner_clean.png";
            const mobileSrc = getOptimizedImageUrl(rawMobile, 800);
            const desktopSrc = getOptimizedImageUrl(rawDesktop, 1920);
            const overlay = slide.overlay;

            return (
              <SwiperSlide key={index}>
                {index === 0 && (
                  <>
                    <link rel="preload" as="image" href={mobileSrc} media="(max-width: 767px)" />
                    <link rel="preload" as="image" href={desktopSrc} media="(min-width: 768px)" />
                  </>
                )}

                {/* Background image */}
                <picture>
                  <source media="(max-width: 767px)" srcSet={mobileSrc} />
                  <source media="(min-width: 768px)" srcSet={desktopSrc} />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={desktopSrc}
                    alt="Khatoon Collection — Premium Ethnic Wear"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "low"}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/slider/khatoon_desktop_banner_clean.png";
                    }}
                  />
                </picture>

                {/* Dark gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

                {/* Text overlay */}
                {overlay && (
                  <div className="absolute inset-0 flex items-center">
                    <div className="mx-auto max-w-[1440px] w-full px-8 md:px-16">
                      <div className="max-w-[500px] pt-16">
                        {/* Brand tag */}
                        <div className="hero-text-animate">
                          <span className="inline-block px-4 py-1.5 text-[11px] tracking-[0.25em] font-medium text-white/90 border border-white/30 rounded-sm backdrop-blur-sm bg-white/5">
                            {overlay.tag}
                          </span>
                        </div>

                        {/* Heading */}
                        <h1 className="hero-text-animate-delay-1 mt-5 font-serif text-[42px] sm:text-[56px] md:text-[72px] text-white leading-[1.1] tracking-[0.02em]">
                          {overlay.heading}
                        </h1>

                        {/* Subtitle */}
                        <p className="hero-text-animate-delay-2 mt-3 text-[16px] sm:text-[18px] text-white/80 font-light tracking-wide">
                          {overlay.subtitle}
                        </p>

                        {/* CTA Button */}
                        <div className="hero-text-animate-delay-3 mt-8">
                          <Link
                            href={overlay.ctaHref}
                            className="inline-block px-8 py-3.5 bg-[#f57bb4] text-white text-[12px] font-bold tracking-[0.2em] uppercase hover:bg-[#e0609e] transition-all duration-300 rounded-sm"
                          >
                            {overlay.cta}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </>
  );
}
