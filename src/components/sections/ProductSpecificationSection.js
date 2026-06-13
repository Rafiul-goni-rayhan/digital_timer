"use client";
import React from "react";
import { Button } from "@heroui/react";

export default function ProductSpecificationSection() {
  const specs = [
    {
      label: "পণ্যের নাম",
      value: "ডিজিটাল টাইমার সুইচ (Digital Timer Switch)",
    },
    { label: "উৎপাদন দেশ", value: "চায়না" },
    { label: "ভোল্টেজ", value: "২২০-২৪০ ভোল্ট" },
    { label: "রেটেড পাওয়ার", value: "২৩০০ ওয়াট" },
    { label: "ফ্রিকোয়েন্সি", value: "৫০হার্জ" },
    { label: "সাইজ", value: "১০.৫x৬x৪ cm" },
    { label: "ওজন", value: "১৪৫ গ্রাম" },
    { label: "প্লাগ টাইপ", value: "ইউকে প্লাগ" },
    { label: "ব্যাটারি ব্যাকআপ", value: "১.২ V – ৮০mAH" },
    { label: "বিদ্যুৎ সাশ্রয়ী", value: "" },
    { label: "LED Display এর মাধ্যমে কন্ট্রোল করা যায়।", value: "" },
  ];

  return (
    <section className="bg-[#d4e4fc] dark:bg-gray-800 text-[#273c5c] dark:text-gray-100 py-12 px-4 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col items-center text-center mb-10">
          <h2 className="text-xl md:text-3xl font-extrabold tracking-wide text-[#273c5c] dark:text-white">
            ডিজিটাল টাইমার সুইচ (Digital Timer Switch) এর বিবরণী:
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center max-w-4xl mx-auto mb-12">
          <div className="md:col-span-7 space-y-3.5 pl-2 md:pl-6">
            {specs.map((spec, index) => (
              <div
                key={index}
                className="flex items-start gap-2.5 text-sm md:text-base font-bold text-slate-800 dark:text-gray-200"
              >
                <span className="text-base shrink-0 mt-0.5">👉</span>
                <p className="tracking-wide">
                  {spec.value ? (
                    <>
                      <span className="text-[#273c5c] dark:text-white">
                        {spec.label}:
                      </span>{" "}
                      {spec.value}
                    </>
                  ) : (
                    spec.label
                  )}
                </p>
              </div>
            ))}
          </div>

          <div className="md:col-span-5 flex justify-center">
            <div className="w-64 h-64  md:w-72 md:h-72 relative flex items-center justify-center">
          
              <img
                src="img_1.png"
                alt="Digital Timer Side View"
                className="object-contain max-h-full rounded-3xl"
              />
            </div>
          </div>
        </div>

        <div className="text-center mb-16">
          <a href="#checkout" className="inline-block">
            <Button
              size="lg"
              radius="none"
              className="bg-[#273c5c] dark:bg-white text-white dark:text-[#273c5c] font-extrabold shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 text-sm md:text-base px-8 py-6"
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

    
        <div className="border-t border-dashed border-[#273c5c]/30 pt-10 max-w-4xl mx-auto text-center">
          <h3 className="text-xl md:text-2xl font-black text-[#273c5c] dark:text-white max-w-2xl mx-auto leading-relaxed mb-8">
            প্রয়োজনে কল করুন, যে কোন আপডেট পেতে আমাদের পেজটি ফলো করুন
          </h3>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto">
       
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            >
              <Button
                size="lg"
                radius="none"
                className="w-full bg-[#273c5c] text-white font-extrabold text-sm md:text-base py-6 flex items-center justify-center gap-2 shadow-md"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
                ফেসবুক পেজ
              </Button>
            </a>

           
            <a href="tel:01869721691" className="w-full">
              <Button
                size="lg"
                radius="none"
                className="w-full bg-[#273c5c] text-white font-extrabold text-sm md:text-base py-6 flex items-center justify-center gap-2 shadow-md"
              >
             
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.802-5.144-4.122-6.944-6.944l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.75Z"
                  />
                </svg>
                01869-721691
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
