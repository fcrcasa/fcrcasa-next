import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PortfolioGrid from "@/components/PortfolioGrid";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "I Nostri Lavori | FCR Casa — Portfolio Cantieri Bergamo e Provincia",
  description:
    "Cantieri reali firmati FCR Casa: ristrutturazioni complete, nuove costruzioni, rifacimenti tetti e spazi commerciali a Treviglio, Trescore Balneario, Martinengo, Covo e Casirate d'Adda.",
  alternates: {
    canonical: "/i-nostri-lavori",
  },
};

export default function NostriLavoriPage() {
  return (
    <main className="pt-28 pb-24 min-h-screen bg-stone-100">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "I nostri lavori", path: "/i-nostri-lavori" },
        ])}
      />

      <div className="container mx-auto">
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-stone-500">
          <Link href="/" className="hover:text-stone-900">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-stone-900">I nostri lavori</span>
        </nav>

        <header className="max-w-3xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta mb-3">
            Portfolio Realizzazioni · Provincia di Bergamo
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-stone-900 leading-[1.08] mb-5">
            I nostri lavori a Bergamo e provincia
          </h1>
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            Esplora le nostre realizzazioni documentate: riqualificazioni
            strutturali in Classe A4, nuove ville, recuperi di corti storiche,
            coperture condominiali e ristrutturazioni commerciali a zero giorni di
            chiusura.
          </p>
        </header>

        <PortfolioGrid showFilters={true} />

        <div className="mt-16 bg-stone-200 border border-stone-300 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl text-stone-900 mb-2">
              Hai un immobile simile da ristrutturare o costruire?
            </h2>
            <p className="text-stone-600 text-base">
              Richiedi un sopralluogo tecnico gratuito con Lorenzo Fontana per un
              preventivo trasparente.
            </p>
          </div>
          <Link
            href="/contatti"
            className="inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-hover text-stone-50 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] min-h-[50px] shrink-0"
          >
            Richiedi preventivo gratuito
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </main>
  );
}
