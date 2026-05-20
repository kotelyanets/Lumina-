"use client";

import { useEffect, useRef } from "react";

export function Analytics() {
  const initializedRef = useRef(false);

  useEffect(() => {
    const checkAndInit = () => {
      // Prevent double initialization in React strict mode or on redundant event triggers
      if (initializedRef.current) return;

      const consentCookie = document.cookie
        .split("; ")
        .find((row) => row.startsWith("lumina-cookie-consent="));

      if (consentCookie) {
        const consentValue = consentCookie.split("=")[1];
        if (consentValue === "accepted") {
          initializedRef.current = true;
          
          // --- SKELETON / STUBS FOR AD PIXELS ---
          console.log("[Analytics] Meta Pixel Initialized");
          console.log("[Analytics] TikTok Pixel Initialized");

          // Downstream marketing specialists can drop real SDK script tags below:
          
          /*
          // === META PIXEL (FACEBOOK) SDK ===
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          
          fbq('init', 'YOUR_PIXEL_ID');
          fbq('track', 'PageView');
          */

          /*
          // === TIKTOK PIXEL SDK ===
          !function (w, d, t) {
            w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var o="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=o,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var a=d.createElement("script");a.type="text/javascript",a.async=!0,a.src=o;var c=d.getElementsByTagName("script")[0];c.parentNode.insertBefore(a,c)};
            
            ttq.load('YOUR_PIXEL_ID');
            ttq.page();
          }(window, document, 'ttq');
          */
        }
      }
    };

    // Check status on mount (for persistent accepted consent)
    checkAndInit();

    // Listen reactively to consent updates (from clicks on Accept All in CookieBanner)
    window.addEventListener("lumina-cookie-consent-updated", checkAndInit);

    return () => {
      window.removeEventListener("lumina-cookie-consent-updated", checkAndInit);
    };
  }, []);

  return null; // Renderless skeleton tracking component
}
