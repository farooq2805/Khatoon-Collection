"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

type Slide = {
  desktopImage: string;
  mobileImage: string;
  alt: string;
  href: string;
};

const SLIDES: Slide[] = [
  {
    desktopImage: "/hero/desktop/01-new-heritage-edit-desktop.webp",
    mobileImage: "/hero/mobile/01-new-heritage-edit-mobile.webp",
    alt: "The New Heritage Edit — Handcrafted Kurtas & Festive Ensembles",
    href: "/products",
  },
  {
    desktopImage: "/hero/desktop/02-ivory-heritage-hero-desktop.webp",
    mobileImage: "/hero/mobile/02-ivory-heritage-hero-mobile.webp",
    alt: "Timeless Grace, Woven in Tradition — Festive & Pret Ethnic Wear",
    href: "/products?sort=newest",
  },
  {
    desktopImage: "/hero/desktop/03-evening-silk-edit-desktop.webp",
    mobileImage: "/hero/mobile/03-evening-silk-edit-mobile.webp",
    alt: "Elegance for Every Celebration — Signature Embroidered Silk Suits",
    href: "/products?sort=newest",
  },
  {
    desktopImage: "/hero/desktop/04-craftsmanship-spotlight-desktop.webp",
    mobileImage: "/hero/mobile/04-craftsmanship-spotlight-mobile.webp",
    alt: "Crafted in Every Stitch — Fine Embroidery, Effortless Luxury",
    href: "/products?sort=bestselling",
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
        }
        .kc-hero .swiper-button-prev,
        .kc-hero .swiper-button-next {
          color: white !important;
          width: 44px !important;
          height: 44px !important;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(4px);
          border-radius: 50%;
          transition: all 0.3s;
        }
        @media (max-width: 767px) {
          .kc-hero .swiper-button-prev,
          .kc-hero .swiper-button-next {
            display: none !important;
          }
        }
        .kc-hero .swiper-button-prev:hover,
        .kc-hero .swiper-button-next:hover {
          background: rgba(255,255,255,0.25);
        }
        .kc-hero .swiper-button-prev::after,
        .kc-hero .swiper-button-next::after {
          font-size: 16px !important;
          font-weight: bold;
        }
        .kc-hero .swiper-pagination {
          bottom: 20px !important;
        }
        @media (max-width: 767px) {
          .kc-hero .swiper-pagination {
            bottom: 12px !important;
          }
        }
        .kc-hero .swiper-pagination-bullet {
          background: white !important;
          opacity: 0.5;
          width: 8px;
          height: 8px;
        }
        .kc-hero .swiper-pagination-bullet-active {
          opacity: 1;
          width: 24px;
          border-radius: 4px;
        }
      `}</style>

      <div className="kc-hero">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          loop
          className="h-full"
        >
          {SLIDES.map((slide, i) => (
            <SwiperSlide key={i}>
              <Link
                href={slide.href}
                className="block relative w-full h-full"
                aria-label={slide.alt}
              >
                {/* Desktop image */}
                <Image
                  src={slide.desktopImage}
                  alt={slide.alt}
                  fill
                  className="object-cover object-center hidden md:block"
                  sizes="100vw"
                  priority={i === 0}
                  quality={90}
                />
                {/* Mobile image */}
                <Image
                  src={slide.mobileImage}
                  alt={slide.alt}
                  fill
                  className="object-cover object-center md:hidden"
                  sizes="100vw"
                  priority={i === 0}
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
