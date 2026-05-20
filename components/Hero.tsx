"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-24 pb-16 lg:pt-32 lg:pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="flex flex-col justify-center space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-foreground">
                Engineered for Perfection. Showroom Shine in 15 Minutes.
              </h1>
              <p className="max-w-[600px] mx-auto lg:mx-0 text-lg text-zinc-500 dark:text-zinc-400 sm:text-xl">
                Advanced SiO2 ceramic infused spray for extreme hydrophobics and lasting protection. Experience the ultimate metallic gloss.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => {
                  document.getElementById("product-details")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex h-14 items-center justify-center rounded-md bg-accent px-8 text-sm font-bold text-accent-foreground shadow transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 uppercase tracking-widest"
              >
                Shop the Pro Kit
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
              <button
                onClick={() => {
                  document.getElementById("before-after")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex h-14 items-center justify-center rounded-md border border-zinc-200 bg-white px-8 text-sm font-bold text-zinc-900 shadow-sm transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-800 uppercase tracking-widest"
              >
                See the Proof
              </button>
            </div>
          </div>
          <div className="mx-auto flex w-full max-w-[500px] items-center justify-center lg:max-w-none">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 shadow-2xl">
              <Image
                src="/images/lumina-ceramic-hydro-coat.png"
                alt="Lumina Ceramic Hydro-Coat"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-8"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
