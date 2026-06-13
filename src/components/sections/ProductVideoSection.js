"use client";
import React from "react";
import { Button } from "@heroui/react";

export default function ProductVideoSection() {
  
  const deviceList = [
    "পুকুরে ব্যবহৃত এয়ারেটর",
    "পানির পাম্প",
    "সিকিউরিটি লাইট",
    "লাইট, ফ্যান",
    "বাগান, খামার বা কৃষি যন্ত্র",
    "ওয়াটার হিটার",
    "বিল বোর্ড",
    "এ্যাকুরিয়াম",
    "টিভি ইত্যাদি",
  ];

  return (
    <section className="bg-[#d4e4fc] dark:bg-gray-800 text-[#273c5c] dark:text-gray-100 pt-16 pb-20 px-4 relative transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        {/* সেকশন মেইন টাইটেল */}
        <h2 className="text-xl md:text-3xl font-extrabold text-center mb-12 tracking-wide text-[#273c5c] dark:text-white leading-snug">
          যে সকল ডিভাইসে ডিজিটাল টাইমার সুইচ ব্যবহার করা যাবেঃ
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-4xl mx-auto">
    
          <div className="space-y-1">
            {deviceList.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 py-2.5 text-base md:text-lg font-bold border-b border-dashed border-[#273c5c]/40 dark:border-gray-600 last:border-0"
              >
                <span className="text-xl shrink-0">👍</span>
                <p className="tracking-wide">{item}</p>
              </div>
            ))}
          </div>

          <div className="w-full aspect-video rounded-lg overflow-hidden shadow-2xl border-[4px] border-white dark:border-gray-700 bg-black">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/EhNJbwZ-NqU"
              title="ডিজিটাল টাইমার সুইচ! // Digital Timer Switch | Automatic Switching Device!"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        <div className="text-center mt-14">
          <a href="#checkout" className="inline-block">
            <Button
              size="lg"
              radius="md"
              className="bg-[#273c5c] dark:bg-white text-white dark:text-[#273c5c] font-extrabold shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 text-sm md:text-base px-8 py-6"
            >
              🛒 অর্ডার করতে চাই
            </Button>
          </a>
        </div>
      </div>
      
    </section>
  );
}
