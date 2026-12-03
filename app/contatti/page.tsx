import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import QuoteWizard from "@/components/QuoteWizard";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Richiedi Preventivo Gratuito | FCR Casa — Impresa Edile Bergamo",
  description:
    "Richiedi un sopralluogo gratuito e un preventivo dettagliato per ristrutturazioni o nuove costruzioni a Bergamo, Treviglio, Brignano Gera d'Adda e provincia.",
  alternates: {
    canonical: "/contatti",
  },
};

export default function ContattiPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contatti e Preventivo — FCR Casa Bergamo",
    url: `${SITE.url}/contatti`,
    mainEntity: {
      "@id": `${SITE.url}/#business`,
    },
  };

  return (
    <main className="pt-28 pb-24 min-h-screen bg-stone-100">
      <JsonLd data={contactPageSchema} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contatti", path: "/contatti" },
        ])}
      />

      <div className="container mx-auto">
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-stone-500">
          <Link href="/" className="hover:text-stone-900">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-stone-900">Contatti</span>
        </nav>

        <header className="max-w-3xl mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta mb-3">
            Preventivo Gratuito · Provincia di Bergamo
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-stone-900 leading-[1.08] mb-4">
            Parliamo del tuo cantiere.
          </h1>
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            Compila i tre passaggi rapidi qui sotto oppure chiama direttamente
            Lorenzo Fontana al{" "}
            <a
              href={SITE.phoneHref}
              className="text-stone-900 font-medium underline decoration-terracotta underline-offset-4"
            >
              {SITE.phoneDisplay}
            </a>
            .
          </p>
        </header>

        <Suspense
          fallback={
            <div className="bg-white border border-stone-300 p-12 text-stone-500 text-sm">
              Caricamento modulo preventivo...
            </div>
          }
        >
          <QuoteWizard />
        </Suspense>
      </div>
    </main>
  );
}
