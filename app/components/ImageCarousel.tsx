"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

import "swiper/css";
import "swiper/css/pagination";

import { imageData } from "../utils/imageData";

export default function ImageCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full mt-[100px] text-center min-h-screen px-2 pd-2">
      <Swiper
        modules={[Pagination]}
        spaceBetween={30}
        slidesPerView={3}
        loop={true}
        centeredSlides={true}
        pagination={{ clickable: true }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 3, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 50 },
        }}
        className="w-full"
      >
        {imageData.map((image, index) => {
          const prevIndex = (activeIndex - 1 + imageData.length) % imageData.length;
          const nextIndex = (activeIndex + 1) % imageData.length;
          const isPrev = index === prevIndex;
          const isNext = index === nextIndex;
          const isActive = index === activeIndex;

          return (
            <SwiperSlide key={image.id} className="relative md:py-10 h-[80%]">
              <Image
                src={image.src}
                alt={image.title}
                width={600}
                height={600}
                className={`h-[300px] md:w-[80%] md:h-[600px] rounded-lg object-cover transition-transform duration-500
                  ${isPrev ? "-rotate-30 translate-y-6 md:translate-y-10" : ""}
                  ${isNext ? "rotate-30 translate-y-6 md:translate-y-10" : ""}
                  ${isActive ? "rotate-0 -translate-y-0 scale-105" : "scale-90"}
                `}
              />
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className="mt-[100px] px-4 min-h-[80px]">
        <AnimatePresence mode="wait">
          <motion.h2
            key={activeIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-3xl font-semibold"
          >
            {imageData[activeIndex]?.title}
          </motion.h2>
          <motion.p
            key={activeIndex + "-desc"}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1 }}
            className="text-gray-500 mt-2 text-lg md:text-xl"
          >
            {imageData[activeIndex]?.description}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
