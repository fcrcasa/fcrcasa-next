"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      setShowBanner(true);
    } else {
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof window !== "undefined" && w.gtag) {
        w.gtag("consent", "update", {
          analytics_storage: consent,
          ad_storage: consent,
          ad_user_data: consent,
          ad_personalization: consent,
        });
      }
    }
  }, []);

  const handleConsent = (status: "granted" | "denied") => {
    localStorage.setItem("cookie_consent", status);
    setShowBanner(false);

    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    if (typeof window !== "undefined" && w.gtag) {
      w.gtag("consent", "update", {
        analytics_storage: status,
        ad_storage: status,
        ad_user_data: status,
        ad_personalization: status,
      });
    }
  };

  if (!showBanner) return null;

  return (
    <div
      role="dialog"
      aria-label="Informativa sui cookie"
      className="fixed bottom-16 lg:bottom-0 left-0 right-0 z-[100] p-4 sm:p-6 bg-stone-50 border-t border-stone-900 shadow-[0_-10px_28px_rgba(24,24,22,0.12)]"
    >
      <div className="container mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex-1">
          <p className="font-serif text-lg text-stone-900 mb-1">
            Informativa sui Cookie
          </p>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            Utilizziamo cookie tecnici e, con il tuo consenso, cookie analitici
            per migliorare il sito. Consulta la nostra{" "}
            <Link
              href="/cookie-policy"
              className="underline text-stone-900 hover:text-terracotta"
            >
              Cookie Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button
            type="button"
            onClick={() => handleConsent("denied")}
            className="flex-1 md:flex-none px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-stone-900 border border-stone-900 bg-white hover:bg-stone-200 transition-colors min-h-[44px]"
          >
            Rifiuta
          </button>
          <button
            type="button"
            onClick={() => handleConsent("granted")}
            className="flex-1 md:flex-none px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-stone-50 bg-stone-900 hover:bg-stone-800 transition-colors min-h-[44px]"
          >
            Accetta
          </button>
        </div>
      </div>
    </div>
  );
}
