"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site-data";

/**
 * Sticky Mobile Thumb-Zone Action Bar (Fitts's Law: >= 48px tap targets at bottom screen edge).
 * Hidden on desktop and on /contatti where the user is already in the quote wizard.
 */
export default function MobileActionBar() {
  const pathname = usePathname();
  if (pathname === "/contatti") return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-stone-100/95 backdrop-blur-md border-t border-stone-300 px-3 py-2.5 shadow-[0_-4px_20px_rgba(24,24,22,0.08)]"
      role="region"
      aria-label="Azioni rapide"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={SITE.phoneHref}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-white border border-stone-900 text-stone-900 text-xs font-semibold uppercase tracking-[0.12em] active:scale-[0.98] transition-transform"
        >
          <Phone size={15} />
          Chiama ora
        </a>
        <Link
          href="/contatti"
          className="inline-flex items-center justify-center gap-1.5 min-h-[48px] bg-terracotta text-stone-50 text-xs font-semibold uppercase tracking-[0.12em] active:scale-[0.98] transition-transform"
        >
          Preventivo
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
