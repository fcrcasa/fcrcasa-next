"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Menu, X, Phone, ChevronDown, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/lib/site-data";

const SERVICE_LINKS = [
  {
    href: "/ristrutturazioni-bergamo",
    label: "Ristrutturazioni complete",
    desc: "Chiavi in mano, appartamenti, ville e bagni",
  },
  {
    href: "/nuove-costruzioni-bergamo",
    label: "Nuove costruzioni",
    desc: "Ville unifamiliari e residenze ad alta efficienza",
  },
  {
    href: "/opere-esterne-bergamo",
    label: "Opere esterne e tetti",
    desc: "Coperture, pavimentazioni, scavi e recinzioni",
  },
];

const NAV_LINKS = [
  { href: "/i-nostri-lavori", label: "I nostri lavori" },
  { href: "/chi-siamo", label: "Chi siamo" },
  { href: "/blog", label: "Guide" },
  { href: "/contatti", label: "Contatti" },
];

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isHomeHero = pathname === "/" && !isScrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobileOpen) {
          setMobileOpen(false);
          menuBtnRef.current?.focus();
        }
        if (servicesOpen) setServicesOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [mobileOpen, servicesOpen]);

  const isServiceActive = SERVICE_LINKS.some((s) => pathname.startsWith(s.href));

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-stone-900 focus:text-stone-50 focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium"
      >
        Salta al contenuto principale
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isHomeHero
            ? "bg-gradient-to-b from-stone-900/65 via-stone-900/30 to-transparent text-stone-50"
            : "bg-stone-100/95 backdrop-blur-md text-stone-900 border-b border-stone-300/80"
        }`}
      >
        <div className="container mx-auto h-20 flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="flex flex-col leading-none group py-2 shrink-0"
            aria-label="FCR Casa — Torna alla Home"
          >
            <span
              className={`font-serif text-2xl md:text-[1.7rem] tracking-[0.06em] transition-colors ${
                isHomeHero ? "text-white" : "text-stone-900"
              }`}
            >
              FCR CASA
            </span>
            <span
              className={`font-mono text-[10px] tracking-[0.18em] uppercase mt-1 transition-colors ${
                isHomeHero ? "text-stone-200/85" : "text-stone-600"
              }`}
            >
              Bergamo · Dal 2015
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Navigazione principale"
            className="hidden lg:flex items-center gap-8"
          >
            {/* Services Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1.5 text-sm font-medium py-2 transition-colors ${
                  isServiceActive
                    ? isHomeHero
                      ? "text-white underline underline-offset-8 decoration-terracotta decoration-2"
                      : "text-terracotta"
                    : isHomeHero
                    ? "text-stone-100/90 hover:text-white"
                    : "text-stone-700 hover:text-stone-900"
                }`}
              >
                Servizi
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full mt-2 w-80 bg-white border border-stone-300 shadow-lg p-2"
                  >
                    {SERVICE_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block p-3.5 hover:bg-stone-100 transition-colors group"
                      >
                        <div className="flex items-center justify-between text-sm font-semibold text-stone-900 group-hover:text-terracotta transition-colors">
                          <span>{item.label}</span>
                          <ArrowRight
                            size={14}
                            className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                          />
                        </div>
                        <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative text-sm font-medium py-2 transition-colors ${
                    active
                      ? isHomeHero
                        ? "text-white"
                        : "text-stone-900"
                      : isHomeHero
                      ? "text-stone-100/90 hover:text-white"
                      : "text-stone-700 hover:text-stone-900"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-terracotta" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href={SITE.phoneHref}
              className={`inline-flex items-center gap-2 font-mono text-xs tracking-wide transition-colors ${
                isHomeHero
                  ? "text-stone-100 hover:text-white"
                  : "text-stone-700 hover:text-stone-900"
              }`}
            >
              <Phone size={14} className="text-terracotta" />
              {SITE.phoneDisplay}
            </a>

            <Link
              href="/contatti"
              className="inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-hover active:scale-[0.98] text-stone-50 text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 transition-all duration-200"
            >
              Richiedi sopralluogo
            </Link>
          </div>

          {/* Mobile Controls: Primary CTA always visible + Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/contatti"
              className="inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-hover text-stone-50 text-[11px] font-semibold uppercase tracking-[0.12em] px-3.5 min-h-[44px] transition-colors"
            >
              Preventivo
            </Link>
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Chiudi menu" : "Apri menu"}
              className={`inline-flex items-center justify-center w-11 h-11 transition-colors ${
                isHomeHero ? "text-white" : "text-stone-900"
              }`}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Full-screen Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden bg-stone-100 border-b border-stone-300 overflow-hidden"
            >
              <nav
                aria-label="Navigazione mobile"
                className="container mx-auto py-6 flex flex-col gap-1"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone-500 px-2 pb-1">
                  Servizi a Bergamo
                </p>
                {SERVICE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between py-3 px-2 text-base font-medium text-stone-900 border-b border-stone-200/80 min-h-[48px]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={16} className="text-terracotta" />
                  </Link>
                ))}

                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone-500 px-2 pt-5 pb-1">
                  Esplora
                </p>
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between py-3 px-2 text-lg font-serif text-stone-900 border-b border-stone-200/80 min-h-[48px]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight size={16} className="text-stone-400" />
                  </Link>
                ))}

                <div className="pt-5 flex flex-col gap-3">
                  <a
                    href={SITE.phoneHref}
                    className="flex items-center justify-center gap-2 border border-stone-900 text-stone-900 py-3.5 text-sm font-semibold min-h-[48px]"
                  >
                    <Phone size={16} />
                    Chiama {SITE.phoneDisplay}
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
