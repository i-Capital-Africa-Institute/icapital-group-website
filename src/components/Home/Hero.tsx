"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";
import Image from "next/image";
import Header from "./Header";
import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaChevronLeft,
  FaChevronRight,
  FaTag,
} from "react-icons/fa";
import { getStrapiImageUrl } from "@/utils/getStrapiImageUrl";

interface HeroArticle {
  title: string;
  slug: string;
  summary?: string;
  featuredImage?: { url: string };
  publicationDate?: string;
  category?: { name: string };
}

interface HeroProps {
  heroData: any;
  newsData?: HeroArticle[];
}

const formatDate = (dateString?: string) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
};

const Hero = ({ heroData, newsData = [] }: HeroProps) => {
  const [active, setActive] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);
  const hasNews = newsData.length > 0;
  const slides = hasNews ? newsData : heroData?.home?.hero_slides || [];

  const getDescriptionText = (description: any) => {
    if (typeof description === "string") return description;
    if (Array.isArray(description)) {
      return description
        .map((block: any) =>
          block.children?.map((child: any) => child.text).join(" "),
        )
        .join("\n");
    }
    return "";
  };

  if (slides.length === 0) {
    return (
      <div className="relative h-screen w-full overflow-hidden bg-[#061C3D]">
        <Header />
        <div className="flex h-full items-center justify-center">
          <p className="text-white/70">Content not available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#061C3D]">
      {/* Fixed Header */}
      <Header />

      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => setActive(swiper.realIndex)}
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        loop={slides.length > 1}
        className="h-full w-full"
      >
        {slides.map((slide: any, index: number) => {
          const title = slide.title || "News & Updates";
          const summary = hasNews
            ? slide.summary
            : getDescriptionText(slide.description);
          const imageUrl = hasNews
            ? slide.featuredImage?.url
            : slide.backgroundImage?.url;
          const slug = slide.slug;

          return (
            <SwiperSlide key={slug || index} className="relative h-full w-full">
              <div className="relative h-full w-full overflow-hidden">
                {imageUrl && (
                  <Image
                    src={getStrapiImageUrl(imageUrl)}
                    alt={title}
                    fill
                    priority={index === 0}
                    quality={90}
                    sizes="100vw"
                    className="absolute inset-0 z-0 scale-105 object-cover transition-transform duration-1000 ease-out"
                  />
                )}

                <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#061C3D]/95 via-[#061C3D]/75 to-[#061C3D]/40" />
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#061C3D]/90 via-transparent to-[#061C3D]/40" />
                <div className="absolute inset-0 z-10 bg-black/20" />

                <div className="absolute inset-0 z-20 flex flex-col justify-center px-8 pt-20 text-white sm:pt-24">
                  <div className="w-full max-w-2xl space-y-6 md:space-y-8">
                    {hasNews && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-wrap items-center gap-3"
                      >
                        <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/80 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg backdrop-blur-md">
                          <FaTag className="text-[10px]" />
                          {slide.category?.name || "News & Updates"}
                        </span>
                        {slide.publicationDate && (
                          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-md">
                            <FaCalendarAlt className="text-[10px] text-orange-400" />
                            {formatDate(slide.publicationDate)}
                          </span>
                        )}
                      </motion.div>
                    )}

                    <motion.h1
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className="max-w-2xl [text-wrap:balance] text-3xl font-extrabold leading-[1.1] tracking-tight text-white drop-shadow-md sm:text-4xl lg:text-4xl"
                    >
                      {title}
                    </motion.h1>

                    {summary && (
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="line-clamp-3 max-w-xl text-base font-medium leading-relaxed text-blue-50/90 drop-shadow-sm sm:text-lg lg:text-lg"
                      >
                        {summary}
                      </motion.p>
                    )}

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="flex flex-wrap items-center gap-4 pt-2"
                    >
                      {hasNews ? (
                        <>
                          <Link
                            href={`/news/${slug}`}
                            className="group flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-black text-white shadow-[0_20px_40px_-10px_rgba(249,115,22,0.5)] transition-all hover:scale-105 hover:bg-orange-600 active:scale-95 sm:text-base"
                          >
                            Read Full Story
                            <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                          </Link>
                          <Link
                            href="/news"
                            className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white hover:text-[#061C3D] active:scale-95 sm:text-base"
                          >
                            View All News
                          </Link>
                        </>
                      ) : (
                        <>
                          {slide.buttonText && (
                            <a
                              href={slide.buttonLink || "/about"}
                              className="group flex items-center gap-3 rounded-full bg-orange-500 px-10 py-5 text-lg font-black text-white shadow-[0_20px_40px_-10px_rgba(249,115,22,0.5)] transition-all hover:scale-105 hover:bg-orange-600"
                            >
                              {slide.buttonText}
                              <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                            </a>
                          )}
                          <Link
                            href="/news"
                            className="rounded-full border border-white/30 bg-white/10 px-10 py-4 text-lg font-bold text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white hover:text-[#061C3D]"
                          >
                            Latest News
                          </Link>
                        </>
                      )}
                    </motion.div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {slides.length > 1 && (
        <>
          <div className="absolute bottom-8 left-8 z-30 flex items-center gap-2 sm:left-16 lg:left-32">
            {slides.map((_: any, index: number) => (
              <button
                key={index}
                type="button"
                onClick={() => swiperRef.current?.slideToLoop(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === active
                    ? "w-10 bg-orange-500"
                    : "w-3 bg-white/40 hover:bg-white/70"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="absolute bottom-8 right-8 z-30 flex items-center gap-4 sm:right-16 lg:right-32">
            <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-sm font-bold text-white/80 backdrop-blur-md sm:flex">
              <span className="font-extrabold text-orange-400">
                {String(active + 1).padStart(2, "0")}
              </span>
              <span>/</span>
              <span>{String(slides.length).padStart(2, "0")}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-xl backdrop-blur-md transition-all hover:border-orange-500 hover:bg-orange-500 active:scale-95"
                aria-label="Previous slide"
              >
                <FaChevronLeft className="text-sm" />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-xl backdrop-blur-md transition-all hover:border-orange-500 hover:bg-orange-500 active:scale-95"
                aria-label="Next slide"
              >
                <FaChevronRight className="text-sm" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Hero;
