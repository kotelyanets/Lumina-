"use client";

import { useState } from "react";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";

type BundleOption = "Standard" | "Pro Kit";

export function ProductDetails() {
  const [selectedBundle, setSelectedBundle] = useState<BundleOption>("Standard");
  const addItem = useCartStore((state) => state.addItem);

  const bundles = [
    {
      id: "Standard",
      title: "Standard Bottle",
      description: "1x 500ml Lumina Ceramic Hydro-Coat.",
      price: 34.99,
    },
    {
      id: "Pro Kit",
      title: "Pro Detailer Kit",
      description: "1x 500ml Spray + 2x Premium 1200GSM Microfiber Towels.",
      price: 49.99,
    },
  ];

  const currentBundle = bundles.find((b) => b.id === selectedBundle)!;

  const handleAddToCart = () => {
    addItem({
      id: selectedBundle === "Standard" ? "prod_ceramic_std" : "prod_ceramic_pro",
      name: `Lumina Ceramic Hydro-Coat - ${selectedBundle}`,
      price: currentBundle.price,
    });
  };

  return (
    <section id="product-details" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl lg:max-w-none lg:grid lg:grid-cols-2 lg:gap-16 items-start">
          
          {/* Product Gallery Stub */}
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 mb-10 lg:mb-0 sticky top-24 border border-zinc-200 dark:border-zinc-800 shadow-xl">
            <Image
              src={selectedBundle === "Standard" ? "/images/lumina-ceramic-hydro-coat.png" : "/images/lumina-pack.png"}
              alt={selectedBundle === "Standard" ? "Lumina Ceramic Hydro-Coat" : "Lumina Pro Detailer Kit"}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-8"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Lumina Ceramic Hydro-Coat
            </h2>
            <p className="mt-4 text-xl text-zinc-500 dark:text-zinc-400">
              The ultimate 15-minute showroom finish.
            </p>

            <div className="mt-8 border-t border-zinc-200 dark:border-zinc-800 pt-8">
              <h3 className="text-sm font-bold text-foreground uppercase tracking-widest mb-4">Select Bundle</h3>
              <div className="flex flex-col space-y-4">
                {bundles.map((bundle) => (
                  <button
                    key={bundle.id}
                    onClick={() => setSelectedBundle(bundle.id as BundleOption)}
                    className={`relative rounded-md border p-6 text-left focus:outline-none transition-colors
                      ${
                        selectedBundle === bundle.id
                          ? "border-zinc-900 dark:border-zinc-50 ring-1 ring-zinc-900 dark:ring-zinc-50 bg-zinc-50 dark:bg-zinc-800/50"
                          : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                      }
                    `}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-base font-bold text-foreground uppercase tracking-wider">{bundle.title}</span>
                      <span className="text-lg font-bold text-foreground tabular-nums">${bundle.price.toFixed(2)}</span>
                    </div>
                    <span className="block mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                      {bundle.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-zinc-200 dark:border-zinc-800 pt-8">
              <div className="text-4xl font-black tracking-tight text-foreground tabular-nums">
                ${currentBundle.price.toFixed(2)}
              </div>
              <button
                onClick={handleAddToCart}
                className="w-full sm:w-auto inline-flex h-14 items-center justify-center rounded-md bg-accent px-12 text-base font-bold text-accent-foreground shadow transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 uppercase tracking-widest"
              >
                Add to Cart
              </button>
            </div>
            
            <div className="mt-10 text-sm text-zinc-500 dark:text-zinc-400 prose dark:prose-invert">
              <p>
                <strong>30-Day Showroom Guarantee.</strong> If you don't see an instant improvement in gloss and hydrophobics, send it back for a full refund. 
                Free expedited shipping on the Pro Detailer Kit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
