"use client";

import { useState, useEffect } from "react";
import { X, Minus, Plus, Loader2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

export function CartDrawer() {
  const { isCartOpen, closeCart, items, updateQuantity, removeItem, totalPrice } = useCartStore();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const displayItems = mounted ? items : [];
  const displayTotalPrice = mounted ? totalPrice : 0;

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setIsCheckingOut(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ items }),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      if (data.checkout_url) {
        window.location.href = data.checkout_url;
      }
    } catch (error) {
      console.error("Error during checkout:", error);
      // Handle error visually here if needed
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-background border-l border-zinc-200 dark:border-zinc-800 shadow-2xl transition-transform duration-300 ease-in-out ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-6 py-4">
          <h2 className="text-lg font-bold tracking-tight text-foreground uppercase">
            Your Cart
          </h2>
          <button
            onClick={closeCart}
            className="rounded-md p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 dark:text-zinc-400 transition-colors"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close cart</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {displayItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center space-y-4 text-center">
              <p className="text-zinc-500 dark:text-zinc-400">Your cart is empty.</p>
              <button
                onClick={closeCart}
                className="text-sm font-medium underline underline-offset-4 hover:text-foreground text-zinc-500"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <ul className="space-y-6">
              {displayItems.map((item) => (
                <li key={item.id} className="flex py-2">
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between text-base font-medium text-foreground">
                      <h3>{item.name}</h3>
                      <p className="ml-4 tabular-nums">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <div className="mt-4 flex flex-1 items-end justify-between text-sm">
                      <div className="flex items-center rounded-md border border-zinc-200 dark:border-zinc-800">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 text-zinc-500 hover:text-foreground transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center tabular-nums text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 text-zinc-500 hover:text-foreground transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="font-medium text-zinc-500 hover:text-foreground underline underline-offset-4"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {displayItems.length > 0 && (
          <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-6 py-6">
            <div className="flex justify-between text-base font-bold text-foreground mb-6">
              <p>Subtotal</p>
              <p className="tabular-nums">${displayTotalPrice.toFixed(2)}</p>
            </div>
            <button
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full flex h-14 items-center justify-center rounded-md bg-accent px-6 text-base font-bold text-accent-foreground shadow transition-colors hover:bg-accent/90 focus-visible:outline-none disabled:opacity-50 uppercase tracking-widest"
            >
              {isCheckingOut ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Processing...
                </>
              ) : (
                "Checkout with Stripe"
              )}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
