"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-between bg-stone-900 text-white overflow-hidden">
      {/* Background Architectural Photograph with calm settle animation */}
      <motion.div
        initial={{ scale: 1.04 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/hero-Yyv9pgbkxJuewnQb.jpg"
          alt="FCR Casa — Impresa edile a Bergamo: nuove costruzioni e ristrutturazioni chiavi in mano"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Architectural directional scrim ensuring WCAG AAA text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/85 via-stone-900/55 to-stone-900/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-transparent to-stone-900/35" />
      </motion.div>

      {/* Main Content — enters fast (< 350ms Doherty Threshold) */}
      <div className="relative z-10 container mx-auto flex-1 flex items-center pt-28 pb-14 lg:pt-32 lg:pb-16">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-xs md:text-[13px] uppercase tracking-[0.22em] text-stone-200 mb-5"
          >
            Impresa Edile · Bergamo e Provincia · Dal 2015
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[2.65rem] sm:text-6xl lg:text-[4.65rem] leading-[1.06] tracking-[-0.015em] text-white mb-6"
          >
            Costruiamo e ristrutturiamo case chiavi in mano a Bergamo.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg md:text-xl text-stone-100/90 max-w-2xl leading-relaxed font-normal mb-9"
          >
            Un unico interlocutore dal sopralluogo gratuito alla consegna delle chiavi.
            Nuove costruzioni, ristrutturazioni integrali e opere esterne con tempi certi e computo metrico trasparente.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <Link
              href="/contatti"
              className="group inline-flex items-center justify-center gap-2.5 bg-terracotta hover:bg-terracotta-hover active:scale-[0.98] text-stone-50 px-7 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-200 min-h-[52px]"
            >
              Richiedi sopralluogo gratuito
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>

            <a
              href="#stimatore"
              className="group inline-flex items-center justify-center gap-2 border border-white/55 hover:border-white hover:bg-white/10 text-white px-6 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] transition-all duration-200 min-h-[52px]"
            >
              Stima il tuo progetto
              <ArrowDown
                size={15}
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Architectural Trust Strip — anchored on warm travertine stone */}
      <div className="relative z-10 bg-stone-100 text-stone-900 border-t border-stone-300">
        <div className="container mx-auto py-5 lg:py-6">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-6 divide-y-0 lg:divide-x divide-stone-300">
            <div className="lg:pr-6">
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-500">
                Esperienza
              </dt>
              <dd className="text-sm sm:text-base font-medium text-stone-900 mt-1">
                Oltre 10 anni in cantiere
              </dd>
            </div>
            <div className="lg:px-6">
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-500">
                Direzione Lavori
              </dt>
              <dd className="text-sm sm:text-base font-medium text-stone-900 mt-1">
                Unico referente: Lorenzo Fontana
              </dd>
            </div>
            <div className="lg:px-6">
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-500">
                Clienti Google
              </dt>
              <dd className="text-sm sm:text-base font-medium text-stone-900 mt-1 inline-flex items-center gap-1.5">
                <span>5,0</span>
                <Star size={14} className="fill-terracotta text-terracotta" />
                <span>Recensioni verificate</span>
              </dd>
            </div>
            <div className="lg:pl-6">
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-500">
                Territorio
              </dt>
              <dd className="text-sm sm:text-base font-medium text-stone-900 mt-1">
                Bergamo · Treviglio · Brignano
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
