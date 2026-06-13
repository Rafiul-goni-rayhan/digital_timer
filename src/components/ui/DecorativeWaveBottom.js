'use client';
import React from 'react';

export default function DecorativeWaveBottom() {
  return (
    <div className="w-full h-[25px] bg-[#273c5c] dark:bg-gray-950 overflow-hidden rotate-180 leading-[0]">
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 283.5 27.8" 
        preserveAspectRatio="none"
        className="w-full h-full fill-[#d4e4fc] dark:fill-gray-800 transition-colors duration-300"
      >
        <path d="M0 0c21.8 1.4 34.6 6.5 48.2 12.3 14 6 28 12.3 46.2 12.3s32.2-6.3 46.2-12.3c13.6-5.8 26.4-10.9 48.2-12.3 21.8 1.4 34.6 6.5 48.2 12.3 14 6 28 12.3 46.2 12.3s32.2-6.3 46.2-12.3c.1-.1.2-.2.3-.2V27.8H0V0z" />
      </svg>
    </div>
  );
}