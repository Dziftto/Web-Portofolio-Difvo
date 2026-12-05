"use client";

import React from "react";
import Marquee from "react-fast-marquee";

export function SelectedWorkMarquee() {
  const items = Array(8).fill("Selected Work");

  return (
    <div className="w-full overflow-hidden border-y border-zinc-200 bg-zinc-100 py-12 transition-colors duration-300 select-none sm:py-16 dark:border-white/10 dark:bg-[#1b1612]">
      <Marquee
        gradient={false}
        speed={45}
        pauseOnHover={true}
        className="overflow-hidden"
      >
        {items.map((text, idx) => (
          <div key={idx} className="mx-6 flex items-center sm:mx-12">
            <span className="text-3xl font-extrabold tracking-tight text-zinc-950 uppercase sm:text-5xl md:text-6xl lg:text-7xl dark:text-white">
              {text}
            </span>
            <span className="ml-10 text-2xl font-black text-[#FF5500] sm:ml-20 sm:text-4xl md:text-5xl">
              •
            </span>
          </div>
        ))}
      </Marquee>
    </div>
  );
}
