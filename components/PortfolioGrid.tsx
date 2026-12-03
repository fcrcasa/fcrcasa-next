"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/lib/projects";

const FILTERS: { id: "tutti" | ProjectCategory; label: string }[] = [
  { id: "tutti", label: "Tutti i cantieri" },
  { id: "ristrutturazioni", label: "Ristrutturazioni" },
  { id: "nuove-costruzioni", label: "Nuove costruzioni" },
  { id: "commerciale", label: "Commerciale" },
  { id: "coperture-bagni", label: "Tetti e bagni" },
];

export default function PortfolioGrid({
  limit,
  showFilters = true,
}: {
  limit?: number;
  showFilters?: boolean;
}) {
  const [activeFilter, setActiveFilter] = useState<"tutti" | ProjectCategory>("tutti");

  const filtered =
    activeFilter === "tutti"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {showFilters && (
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filtra cantieri per tipologia"
        >
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(f.id)}
                className={`px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors min-h-[44px] border ${
                  isActive
                    ? "bg-stone-900 text-stone-50 border-stone-900"
                    : "bg-stone-50 text-stone-700 border-stone-300 hover:border-stone-900 hover:text-stone-900"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Asymmetric Architectural Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10"
      >
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, idx) => {
            // Editorial rhythm: 7/5 then 5/7 on desktop when showing >= 2 items
            const pattern = idx % 4;
            const colSpan =
              visibleProjects.length === 1
                ? "md:col-span-12"
                : pattern === 0 || pattern === 3
                ? "md:col-span-7"
                : "md:col-span-5";
            const aspect =
              pattern === 0 || pattern === 3
                ? "aspect-[16/10]"
                : "aspect-[4/3] md:aspect-[5/4]";

            return (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={`${colSpan} group`}
              >
                <Link
                  href={`/i-nostri-lavori/${project.slug}`}
                  className="block h-full bg-white border border-stone-300/80 hover:border-stone-900 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className={`relative w-full ${aspect} overflow-hidden bg-stone-200`}>
                    <Image
                      src={project.coverImage}
                      alt={`${project.shortTitle} — ${project.categoryLabel}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 ease-architectural group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6 lg:p-8 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-stone-500 mb-3">
                        <span>
                          {project.location} · {project.year}
                        </span>
                        <span className="text-terracotta font-medium">
                          {project.categoryLabel}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl lg:text-[1.75rem] text-stone-900 leading-snug group-hover:text-terracotta transition-colors">
                        {project.shortTitle}
                      </h3>

                      <p className="text-sm lg:text-base text-stone-600 leading-relaxed mt-3">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-stone-200 flex items-center justify-between gap-4">
                      <span className="font-mono text-xs text-stone-700">
                        {project.highlightSpec}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-stone-900 group-hover:text-terracotta transition-colors shrink-0">
                        Scheda cantiere
                        <ArrowUpRight
                          size={15}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
