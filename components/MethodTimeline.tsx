"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Compass, FileText, HardHat, KeyRound } from "lucide-react";
import { METHOD_STEPS } from "@/lib/site-data";

const STEP_ICONS = [Compass, FileText, HardHat, KeyRound];

/**
 * Scroll-Linked Architectural Progress Rail (Zeigarnik Effect + Process Certainty).
 * Never hijacks scroll; draws a subtle terracotta rail as the section crosses viewport.
 */
export default function MethodTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      ref={sectionRef}
      id="metodo"
      className="py-20 lg:py-28 bg-stone-200 border-y border-stone-300"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta mb-3">
              Il Metodo FCR · Processo Chiavi in Mano
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-stone-900 leading-[1.12]">
              Zero imprevisti, un unico referente dal primo sopralluogo alle chiavi.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-stone-600 leading-relaxed">
              In edilizia la serenità nasce dal metodo. Ogni cantiere FCR Casa segue
              quattro passaggi chiari, con preventivi dettagliati prima di iniziare e
              aggiornamenti settimanali fino al collaudo.
            </p>
          </div>
        </div>

        {/* Scroll-linked Terracotta Progress Rail */}
        <div className="relative h-[3px] w-full bg-stone-300 mb-10 overflow-hidden" aria-hidden="true">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
            className="absolute inset-0 bg-terracotta"
          />
        </div>

        {/* 4 Method Phases */}
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {METHOD_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx];
            return (
              <li
                key={item.step}
                className="bg-stone-50 border border-stone-300/90 p-7 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-stone-500">
                      {item.step}
                    </span>
                    <Icon size={20} className="text-terracotta" strokeWidth={1.6} />
                  </div>

                  <h3 className="font-serif text-2xl text-stone-900 leading-snug mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <p className="pt-4 border-t border-stone-200 font-mono text-[11px] uppercase tracking-[0.12em] text-terracotta">
                  {item.outcome}
                </p>
              </li>
            );
          })}
        </ol>

        {/* Contextual CTA bar */}
        <div className="mt-12 pt-8 border-t border-stone-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-base text-stone-700">
            Stai pianificando una ristrutturazione o una nuova costruzione in provincia di Bergamo?
          </p>
          <Link
            href="/contatti"
            className="group inline-flex items-center justify-center gap-2.5 bg-terracotta hover:bg-terracotta-hover active:scale-[0.98] text-stone-50 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] transition-all min-h-[48px] shrink-0"
          >
            Prenota sopralluogo gratuito
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
