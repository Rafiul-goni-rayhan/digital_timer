"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@heroui/react";

export default function HeroSection() {
  const allImages = [
    { id: 0, src: "/img_3.png", alt: "View 1" },
    { id: 1, src: "/img_2.png", alt: "View 2" },
    { id: 2, src: "/img_3.png", alt: "View 3" },
    { id: 3, src: "/img_2.png", alt: "View 4" },
    { id: 4, src: "/img_4.png", alt: "View 5" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % allImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [allImages.length]);

  const firstImgIndex = currentIndex;
  const secondImgIndex = (currentIndex + 1) % allImages.length;
  const thirdImgIndex = (currentIndex + 2) % allImages.length;

  return (
    <section className="bg-[#273c5c] dark:bg-gray-900 text-white pt-10 pb-20 px-4 text-center relative overflow-hidden transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        {/* লোগো */}
        <div className="inline-block bg-white text-black px-4 py-1 font-bold text-base rounded mb-6 shadow-sm">
          Logo.
        </div>

        <h1 className="text-xl md:text-[25px] font-extrabold leading-snug max-w-4xl mx-auto mb-10 tracking-wide px-2">
          ডিজিটাল টাইমার (Digital Timer Switch AC 220V ) ব্যবহারে যেকোন
          ইলেকট্রনিক্স যন্ত্র সময়মত বন্ধ ও চালু করতে পারবেন, বাঁচিয়ে দিতে পারে
          অনাকাঙ্ক্ষিত বিদ্যুতের অপচয়।
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-6">
          {/* ১ম ইমেজ বক্স (Active Index) */}
          <div className="bg-transparent  rounded border-[2px] border-white/90 shadow-lg transition-all duration-500">
            <div className="bg-[#273c5c] dark:bg-gray-800 p-0.5 border border-white/40 rounded">
              <div className="bg-white rounded p-1 flex items-center justify-center min-h-[240px] md:min-h-[260px]">
                <img
                  src={allImages[firstImgIndex].src}
                  alt={allImages[firstImgIndex].alt}
                  className="max-h-[300px] object-contain"
                />
              </div>
            </div>
          </div>

          <div className="bg-transparent  rounded border-[2px] border-white/90 shadow-lg transition-all duration-500">
            <div className="bg-[#273c5c] dark:bg-gray-800 p-0.5 border border-white/40 rounded">
              <div className="bg-white rounded p-1 flex items-center justify-center min-h-[250px] md:min-h-[260px]">
                <img
                  src={allImages[secondImgIndex].src}
                  alt={allImages[secondImgIndex].alt}
                  className="max-h-[300px] object-contain"
                />
              </div>
            </div>
          </div>

          <div className="bg-transparent  rounded border-[2px] border-white/90 shadow-lg transition-all duration-500">
            <div className="bg-[#273c5c] dark:bg-gray-800 p-0.5 border border-white/40 rounded">
              <div className="bg-white rounded p-1 flex items-center justify-center min-h-[240px] md:min-h-[260px]">
                <img
                  src={allImages[thirdImgIndex].src}
                  alt={allImages[thirdImgIndex].alt}
                  className="max-h-[300px] object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center gap-2.5 mb-10">
          {allImages.map((img) => (
            <button
              key={img.id}
              onClick={() => setCurrentIndex(img.id)}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === img.id
                  ? "w-3 h-3 bg-white scale-125"
                  : "w-2.5 h-2.5 bg-white/40 hover:bg-white/70"
              }`}
              title={`Go to slide ${img.id + 1}`}
            />
          ))}
        </div>

        <div className="text-center">
          <a href="#checkout" className="inline-block">
            <Button
              size="lg"
              radius="none"
              className="bg-[#d4e4fc] dark:bg-gray-800 text-[#273c5c] dark:text-white font-extrabold shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 text-base md:text-lg px-8 py-6 border border-slate-300 dark:border-gray-600"
            >
              <div className="flex gap-3 justify-center">
                <div>
                <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                />
              </svg>
              </div>
            <div> অর্ডার করতে চাই</div>
              </div>
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
