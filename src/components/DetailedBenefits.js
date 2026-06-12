'use client';
import React from 'react';
import { Button } from "@heroui/react";

export default function DetailedBenefits() {
  const benefitsList = [
    "যেকোন ইলেকট্রনিক্স যন্ত্র এটির মাধ্যমে নিজের সুবিধামত On/Off করা যায়।",
    "এটির সাহায্যে আপনার কারেন্ট, বাড়িয়ে, বাঁচিয়ে কমানো অটোমেটিক উপায়ে সম্ভব।",
    "সেট টাইম অনুযায়ী automatic চার্জ বন্ধ করতে পারা।",
    "মোবাইল বা ব্যাটারী ওভারচার্জিং প্রতিরোধ করতে সাহায্য করে।",
    "অতিরিক্ত চার্জ হওয়া রোধ করার মাধ্যমে ইলেকট্রনিক্স ডিভাইসের আয়ু বাড়ে।",
    "ডিজিটাল এই Air pump Automatic On/Off করা যায় এর ফলে অতিরিক্ত Air pump এর প্রয়োজন হয় না।",
    "টাইম সেটিং এর মাধ্যমে নির্দিষ্ট কোন সময়/ঘন্টা পর পর পানির পাম্প ব্যবহার করা যায়।",
    "অনাকাঙ্ক্ষিত বিদ্যুৎ অপচয় রোধ করতে Automatic টাইমার খুব ভাল অবদান রাখতে পারে।",
    "সুবিধার মত Wifi Router On/Off করা যায়।",
    "ফ্রিজ/রেফ্রিজারেটর বাচাতে ফাস্ট টাইমে এটির মাধ্যমে নির্দিষ্ট টাইমে On/Off করে দীর্ঘ মেয়াদে রাখা এবং এতে নতুন নষ্ট না হওয়া এবং বিদ্যুৎ বিল কম হওয়া।",
    "স্মার্টফোন/মোবাইল / ট্যাপ বার বার অতিরিক্ত চার্জিং করলে মোবাইল নষ্ট বা দূর্ঘটনা হবার আশংকা থাকে। এটি ব্যবহারের মোবাইল নির্দিষ্ট টাইম পর্যন্ত চার্জ নিয়ে বন্ধ হয়ে যাবে।",
    "বাল্ব, লাইটিং বাতি, ফ্যান ইত্যাদি On/Off করার কাজে চমৎকার করা যায়।",
    "ডাইভিং বা পানির সকল ইলেকট্রনিক্স বাইক মেকানিজমে টাইম নির্দিষ্ট ট্রিকস অনুযায়ী সেট করতে পারবেন।",
    "অনুমোদিত তার বা ভাল তারে কেবল এই টাইমার সেটিং খুবই গুরুত্বপূর্ণ টাইম অনুযায়ী সুইচ অন অফ করতে পারবেন।",
    "আইটি বা সাইবার ইন্ডাস্ট্রিতে ওয়ান ধরনের ইলেকট্রনিক্স ডিভাইসগুলোকে বিশেষ সুবিধা ও নিরাপত্তা দিতে মোড ও টাইপ সেট করে টাইম ডিফাইন করে On/Off করে দিতে পারবেন। এটির একমাত্র কাজ সেটাপ করা নির্দিষ্ট সময়সূচী অনুযায়ী On/Off হতে থাকবে।",
  ];

  return (
    <section className="bg-[#273c5c] dark:bg-gray-950 text-white py-14 px-4 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        
        {/* সেকশন হেডিং এবং আপনার কাস্টম SVG ঢেউ */}
        <div className="flex flex-col items-center text-center mb-10">
          <h2 className="text-xl md:text-3xl font-extrabold tracking-wide">
            ডিজিটাল অটো টাইমারের বিস্তারিত আরো ব্যবহার:
          </h2>
          
         
        </div>
        
        <div className="max-w-4xl mx-auto space-y-4 text-sm md:text-base md:leading-relaxed text-gray-200 dark:text-gray-300">
          {benefitsList.map((benefit, index) => (
            <div key={index} className="flex items-start gap-2.5">
              <span className="text-[#d4e4fc] dark:text-gray-500 font-bold shrink-0 mt-0.5 text-base md:text-lg">
                ➔
              </span>
              <p className="tracking-wide">{benefit}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center border-t border-dashed border-white/20 pt-8 max-w-3xl mx-auto">
          <div className="text-yellow-400 font-black text-lg md:text-2xl tracking-widest animate-pulse">
            *** অফার ***
          </div>
          <p className="text-xs md:text-sm text-gray-300 font-medium mt-3 max-w-2xl mx-auto leading-relaxed">
            ১৫ দিন সুবিধা নিয়ে প্রজেক্টের সাথে অনাকাঙ্ক্ষিত কিছু হলে বা ম্যাচ না করলে চেঞ্জ বা রিটার্ন এর ফুল গ্যারান্টি। তবে টাইম রানিং অবস্থায় কোনো গ্যারান্টি বুক থাকবে না বা গ্যারান্টি ক্লেইম করতে পারবেন না কিন্তু ১৫ দিন মেয়াদে সেট করা প্রোডাক্টের কোনো এরর আসলে, পুর্ন নবীকরন সুবিধা পাবেন।
          </p>
        </div>

        <div className="text-center mt-10">
          <a href="#checkout" className="inline-block">
            <Button 
              size="lg"
              radius="none"
              className="bg-[#d4e4fc] dark:bg-gray-800 text-[#273c5c] dark:text-white font-extrabold shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 text-sm md:text-base px-8 py-6 border border-slate-300 dark:border-gray-600"
            >
            
              অর্ডার করতে চাই
            </Button>
          </a>
        </div>
        
      </div>
    </section>
  );
}