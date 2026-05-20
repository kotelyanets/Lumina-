"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeftRight } from "lucide-react";

export function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <section id="before-after" className="py-24 sm:py-32 bg-zinc-100 dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl lg:text-center mb-16">
          <h2 className="text-base font-bold leading-7 text-zinc-900 dark:text-zinc-50 uppercase tracking-widest">
            Visual Proof
          </h2>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            See the difference instantly.
          </p>
          <p className="mt-6 text-lg leading-8 text-zinc-500 dark:text-zinc-400">
            Slide to compare an unprotected, dirty panel against the intense gloss and hydrophobic water-beading of Lumina Ceramic Hydro-Coat.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl select-none group">
            {/* Base Image (After - Clean Right Half) */}
            <div className="absolute inset-0">
              <Image
                src="/images/before-after.png"
                alt="After Ceramic Coating"
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover scale-200 origin-right"
              />
            </div>

            {/* Overlay Image (Before - Dirty Left Half) */}
            <div 
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <Image
                src="/images/before-after.png"
                alt="Before Ceramic Coating"
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover scale-200 origin-left"
              />
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 flex items-center justify-center cursor-ew-resize"
              style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
            >
              <div className="h-full w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)]"></div>
              <div className="absolute h-10 w-10 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-zinc-200 text-zinc-900 group-hover:scale-110 transition-transform">
                <ArrowLeftRight className="h-5 w-5" />
              </div>
            </div>

            {/* Invisible Range Input for interaction */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
              aria-label="Image comparison slider"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
