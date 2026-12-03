"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Info, Clock, ShieldCheck } from "lucide-react";

type InterventionId = "ristrutturazione" | "nuova-costruzione" | "tetto-esterni";
type FinishId = "essenziale" | "chiavi-in-mano" | "su-misura";

const INTERVENTIONS: {
  id: InterventionId;
  label: string;
  wizardValue: string;
  minSqm: number;
  maxSqm: number;
  defaultSqm: number;
  baseMinPerSqm: number;
  baseMaxPerSqm: number;
  baseMonthsMin: number;
  baseMonthsMax: number;
}[] = [
  {
    id: "ristrutturazione",
    label: "Ristrutturazione completa",
    wizardValue: "Ristrutturazione Completa",
    minSqm: 50,
    maxSqm: 300,
    defaultSqm: 120,
    baseMinPerSqm: 750,
    baseMaxPerSqm: 1150,
    baseMonthsMin: 3,
    baseMonthsMax: 5,
  },
  {
    id: "nuova-costruzione",
    label: "Nuova costruzione",
    wizardValue: "Costruzione Nuova Casa",
    minSqm: 90,
    maxSqm: 380,
    defaultSqm: 160,
    baseMinPerSqm: 1750,
    baseMaxPerSqm: 2350,
    baseMonthsMin: 10,
    baseMonthsMax: 14,
  },
  {
    id: "tetto-esterni",
    label: "Tetto o opere esterne",
    wizardValue: "Opere Esterne o Tetto",
    minSqm: 40,
    maxSqm: 300,
    defaultSqm: 110,
    baseMinPerSqm: 220,
    baseMaxPerSqm: 420,
    baseMonthsMin: 1,
    baseMonthsMax: 2,
  },
];

const FINISHES: { id: FinishId; label: string; multiplier: number; note: string }[] = [
  {
    id: "essenziale",
    label: "Standard",
    multiplier: 0.9,
    note: "Materiali certificati di linea classica",
  },
  {
    id: "chiavi-in-mano",
    label: "Chiavi in mano",
    multiplier: 1.05,
    note: "Finiture medio-alte e impianti ad alta efficienza",
  },
  {
    id: "su-misura",
    label: "Su misura",
    multiplier: 1.25,
    note: "Soluzioni sartoriali, grandi formati e domotica",
  },
];

function formatEuro(n: number) {
  const rounded = Math.round(n / 1000) * 1000;
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(rounded);
}

/**
 * Interactive Transparent Cost & Timeline Estimator (Tesler's Law + Reciprocity + Hick's Law).
 * Shows an immediate meaningful result before any user input, then carries selections into /contatti.
 */
export default function ProjectEstimator() {
  const [interventionId, setInterventionId] = useState<InterventionId>("ristrutturazione");
  const [sqm, setSqm] = useState<number>(120);
  const [finishId, setFinishId] = useState<FinishId>("chiavi-in-mano");

  const intervention =
    INTERVENTIONS.find((i) => i.id === interventionId) ?? INTERVENTIONS[0];
  const finish = FINISHES.find((f) => f.id === finishId) ?? FINISHES[1];

  const handleInterventionChange = (id: InterventionId) => {
    setInterventionId(id);
    const next = INTERVENTIONS.find((i) => i.id === id);
    if (next) {
      setSqm((prev) =>
        prev < next.minSqm || prev > next.maxSqm ? next.defaultSqm : prev
      );
    }
  };

  const estimate = useMemo(() => {
    const minCost = sqm * intervention.baseMinPerSqm * finish.multiplier;
    const maxCost = sqm * intervention.baseMaxPerSqm * finish.multiplier;
    const extraMonths = sqm > 180 ? 2 : sqm > 130 ? 1 : 0;
    const minMonths = intervention.baseMonthsMin + Math.floor(extraMonths / 2);
    const maxMonths = intervention.baseMonthsMax + extraMonths;
    return { minCost, maxCost, minMonths, maxMonths };
  }, [sqm, intervention, finish]);

  const quoteUrl = `/contatti?servizio=${encodeURIComponent(
    intervention.wizardValue
  )}&mq=${sqm}&finitura=${encodeURIComponent(finish.label)}`;

  return (
    <section id="stimatore" className="py-20 lg:py-28 bg-stone-100">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta mb-3">
            Trasparenza · Orientamento Costi e Tempi
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-stone-900 leading-tight mb-4">
            Stima indicativa del tuo progetto
          </h2>
          <p className="text-base text-stone-600 leading-relaxed">
            Nessuna email richiesta per orientarti. Seleziona tipologia e metratura
            per una forbice realistica basata sui cantieri in provincia di Bergamo.
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-white border border-stone-300 grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Controls */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-8">
            {/* Control 1: Intervention Type */}
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-stone-500 mb-3">
                Tipologia di intervento
              </span>
              <div className="flex flex-wrap gap-2">
                {INTERVENTIONS.map((item) => {
                  const active = item.id === interventionId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleInterventionChange(item.id)}
                      aria-pressed={active}
                      className={`px-4 py-2.5 text-sm font-medium transition-colors min-h-[44px] border ${
                        active
                          ? "bg-stone-900 text-stone-50 border-stone-900"
                          : "bg-stone-50 text-stone-700 border-stone-300 hover:border-stone-900"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Control 2: Surface Slider */}
            <div>
              <div className="flex items-baseline justify-between mb-3">
                <label
                  htmlFor="estimator-sqm"
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone-500"
                >
                  Superficie indicativa
                </label>
                <span className="font-mono text-lg font-semibold text-stone-900 tabular-nums">
                  {sqm} mq
                </span>
              </div>
              <input
                id="estimator-sqm"
                type="range"
                min={intervention.minSqm}
                max={intervention.maxSqm}
                step={10}
                value={sqm}
                onChange={(e) => setSqm(Number(e.target.value))}
                className="fcr-slider"
              />
              <div className="flex justify-between font-mono text-[11px] text-stone-500 mt-2 tabular-nums">
                <span>{intervention.minSqm} mq</span>
                <span>{Math.round((intervention.minSqm + intervention.maxSqm) / 2)} mq</span>
                <span>{intervention.maxSqm} mq</span>
              </div>
            </div>

            {/* Control 3: Finish Level */}
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-stone-500 mb-3">
                Livello di finitura
              </span>
              <div className="grid grid-cols-3 gap-2">
                {FINISHES.map((item) => {
                  const active = item.id === finishId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFinishId(item.id)}
                      aria-pressed={active}
                      className={`px-3 py-3 text-xs sm:text-sm font-medium transition-colors min-h-[46px] border text-center ${
                        active
                          ? "bg-stone-900 text-stone-50 border-stone-900"
                          : "bg-stone-50 text-stone-700 border-stone-300 hover:border-stone-900"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-stone-600 mt-2.5">{finish.note}</p>
            </div>
          </div>

          {/* Right Column: Live Transparent Result */}
          <div className="lg:col-span-5 bg-stone-200 border-t lg:border-t-0 lg:border-l border-stone-300 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta mb-3">
                Stima indicativa · Bergamo e provincia
              </p>

              <motion.div
                key={`${estimate.minCost}-${estimate.maxCost}`}
                initial={{ opacity: 0.5, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="font-serif text-3xl sm:text-4xl text-stone-900 tabular-nums tracking-tight leading-tight"
                aria-live="polite"
              >
                {formatEuro(estimate.minCost)} – {formatEuro(estimate.maxCost)}
              </motion.div>

              <div className="mt-5 space-y-2.5 text-sm text-stone-700">
                <p className="flex items-center gap-2">
                  <Clock size={16} className="text-terracotta shrink-0" />
                  <span>
                    Tempi medi di cantiere:{" "}
                    <strong className="text-stone-900">
                      {estimate.minMonths} – {estimate.maxMonths} mesi
                    </strong>
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-terracotta shrink-0" />
                  <span>Unico referente tecnico · Computo metrico analitico</span>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <Link
                href={quoteUrl}
                className="group w-full inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-hover active:scale-[0.98] text-stone-50 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] transition-all min-h-[52px]"
              >
                Prenota sopralluogo gratuito
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <p className="flex items-start gap-2 text-[11px] text-stone-600 leading-relaxed">
                <Info size={14} className="shrink-0 mt-0.5 text-stone-500" />
                <span>
                  Forbice puramente orientativa (IVA e spese tecniche escluse). Il
                  preventivo reale viene redatto gratuitamente dopo il sopralluogo in
                  cantiere.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
