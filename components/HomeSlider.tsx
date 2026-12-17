"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type Slide = {
  desktopImage: string;
  mobileImage: string;
  alt: string;
  href: string;
};

const SLIDES: Slide[] = [
  {
    desktopImage: "/hero/desktop/01-pastel-lilac-edit-desktop.webp",
    mobileImage: "/hero/mobile/01-pastel-lilac-edit-mobile.webp",
    alt: "Effortless Pastel Elegance — Lilac Embroidered Kurta Sets",
    href: "/products",
  },
  {
    desktopImage: "/hero/desktop/02-mustard-festive-suit-desktop.webp",
    mobileImage: "/hero/mobile/02-mustard-festive-suit-mobile.webp",
    alt: "Radiance in Every Thread — Mustard Embroidered Festive Suits",
    href: "/products?sort=newest",
  },
  {
    desktopImage: "/hero/desktop/03-berry-party-wear-desktop.webp",
    mobileImage: "/hero/mobile/03-berry-party-wear-mobile.webp",
    alt: "Bold Elegance for Celebrations — Signature Berry Embroidered Suits",
    href: "/products?sort=bestselling",
  },
  {
    desktopImage: "/hero/desktop/04-sage-floral-pret-desktop.webp",
    mobileImage: "/hero/mobile/04-sage-floral-pret-mobile.webp",
    alt: "Serene Style, Tailored for You — Sage Floral Embroidered Pret Sets",
    href: "/products?sort=newest",
  },
];

export default function HomeSlider() {
  return (
    <>
      <style jsx global>{`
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
          overflow: hidden;
        }

        /* Ken Burns zoom on active slide */
        .kc-hero .swiper-slide-active .kc-hero-img {
          animation: kcKenBurns 8s ease-out forwards;
        }
        @keyframes kcKenBurns {
          0% { transform: scale(1); }
          100% { transform: scale(1.06); }
        }

        /* Navigation arrows — glassmorphism style like competitor */
        .kc-hero .swiper-button-prev,
        .kc-hero .swiper-button-next {
          width: 40px !important;
          height: 40px !important;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.5);
          background: rgba(43, 27, 30, 0.3) !important;
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          transition: all 0.3s ease;
          color: white !important;
        }
        .kc-hero .swiper-button-prev:hover,
        .kc-hero .swiper-button-next:hover {
          background: rgba(107, 29, 47, 0.75) !important;
          border-color: rgba(255,255,255,0.7);
        }
        .kc-hero .swiper-button-prev::after,
        .kc-hero .swiper-button-next::after {
          font-size: 14px !important;
          font-weight: bold;
        }
        @media (max-width: 767px) {
          .kc-hero .swiper-button-prev,
          .kc-hero .swiper-button-next {
            width: 34px !important;
            height: 34px !important;
          }
          .kc-hero .swiper-button-prev::after,
          .kc-hero .swiper-button-next::after {
            font-size: 12px !important;
          }
          .kc-hero .swiper-button-prev {
            left: 10px !important;
          }
          .kc-hero .swiper-button-next {
            right: 10px !important;
          }
        }

        /* Pagination dots — competitor style */
        .kc-hero .swiper-pagination {
          bottom: 20px !important;
        }
        @media (max-width: 767px) {
          .kc-hero .swiper-pagination {
            bottom: 14px !important;
          }
        }
        .kc-hero .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(43, 27, 30, 0.35) !important;
          border: 1px solid rgba(255,255,255,0.75);
          opacity: 1 !important;
          transition: all 0.3s ease;
          margin: 0 5px !important;
        }
        .kc-hero .swiper-pagination-bullet-active {
          background: #6B1D2F !important;
          border-color: #F8F4EC;
          transform: scale(1.3);
        }

        /* Slide-in animation on content */
        .kc-hero .swiper-slide-active .kc-slide-link {
          animation: kcSlideIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes kcSlideIn {
          0% { opacity: 0.7; }
          100% { opacity: 1; }
        }
      `}</style>

      <div className="kc-hero">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          loop
          speed={700}
          grabCursor
          className="h-full"
        >
          {SLIDES.map((slide, i) => (
            <SwiperSlide key={i}>
              <Link
                href={slide.href}
                className="kc-slide-link block relative w-full h-full"
                aria-label={slide.alt}
              >
                {/* Desktop image (16:9) */}
                <Image
                  src={slide.desktopImage}
                  alt={slide.alt}
                  fill
                  className="kc-hero-img object-cover object-center hidden md:block"
                  sizes="100vw"
                  priority={i === 0}
                  loading={i === 0 ? "eager" : "lazy"}
                  quality={90}
                />
                {/* Mobile image (9:16) */}
                <Image
                  src={slide.mobileImage}
                  alt={slide.alt}
                  fill
                  className="kc-hero-img object-cover object-center md:hidden"
                  sizes="100vw"
                  priority={i === 0}
                  loading={i === 0 ? "eager" : "lazy"}
                  quality={90}
                />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
