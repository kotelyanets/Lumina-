"use client";

import { useState, useEffect } from "react";
import { ShieldCheck } from "lucide-react";

export function CookieBanner() {
  const [mounted, setMounted] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if the cookie already exists
    const hasConsent = document.cookie.split("; ").find((row) => row.startsWith("lumina-cookie-consent="));
    if (!hasConsent) {
      setShouldRender(true);
      // Small delay for clean entrance animation
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleConsent = (status: "accepted" | "declined") => {
    // Save choice in native document cookies for 365 days (31536000 seconds)
    document.cookie = `lumina-cookie-consent=${status}; max-age=31536000; path=/; SameSite=Lax; Secure`;
    
    // Dispatch custom event to notify Analytics component reactively
    window.dispatchEvent(new Event("lumina-cookie-consent-updated"));
    
    // Trigger fade-out animation
    setIsVisible(false);
    const timer = setTimeout(() => {
      setShouldRender(false);
    }, 300); // matching the transition duration
    return () => clearTimeout(timer);
  };

  if (!mounted || !shouldRender) return null;

  return (
    <div
      className={`fixed bottom-6 left-6 right-6 z-50 md:left-auto md:right-8 md:max-w-md transition-all duration-300 ease-out transform ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <div className="rounded-xl border border-zinc-800 bg-zinc-950/95 backdrop-blur-md p-6 shadow-2xl">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-850 text-foreground">
            <ShieldCheck className="h-5 w-5 text-zinc-400" />
          </div>
          <div className="flex-1 space-y-1">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Cookie Consent
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              We use cookies to improve your shopping experience, analyze performance, and provide premium tailored offers. By clicking "Accept All", you consent to our use of cookies.
            </p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-3 border-t border-zinc-800 pt-4">
          <button
            onClick={() => handleConsent("declined")}
            className="rounded px-3 py-1.5 text-xs font-semibold text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all duration-200"
          >
            Decline
          </button>
          <button
            onClick={() => handleConsent("accepted")}
            className="rounded bg-accent text-accent-foreground px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-accent/90 transition-all duration-200 shadow-md shadow-accent/10 cursor-pointer"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
