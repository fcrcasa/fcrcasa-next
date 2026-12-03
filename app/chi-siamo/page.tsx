import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Check } from "lucide-react";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Chi Siamo | FCR Casa — Impresa Edile a Bergamo dal 2015",
  description:
    "FCR Casa, impresa edile a Brignano Gera d'Adda (Bergamo) fondata nel 2015 da Lorenzo Fontana. Un unico referente per ristrutturazioni e nuove costruzioni in tutta la provincia.",
  alternates: {
    canonical: "/chi-siamo",
  },
};

export default function ChiSiamoPage() {
  return (
    <main className="pt-28 pb-24 min-h-screen bg-stone-100">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Chi siamo", path: "/chi-siamo" },
        ])}
      />

      <div className="container mx-auto">
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-stone-500">
          <Link href="/" className="hover:text-stone-900">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-stone-900">Chi siamo</span>
        </nav>

        {/* Hero Editorial Header */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16 pb-12 border-b border-stone-300">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta mb-3">
              Dal 2015 · Brignano Gera d&apos;Adda (BG)
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-stone-900 leading-[1.08]">
              Un unico interlocutore, zero compromessi sulla qualità costruttiva.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
              Fondata nel 2015 da Lorenzo Fontana, F.C.R. Casa unisce la cultura
              artigianale del cantiere bergamasco con una gestione tecnica rigorosa
              di tempi, budget e certificazioni.
            </p>
          </div>
        </header>

        {/* Story Split 1 */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-20">
          <div className="lg:col-span-6 space-y-5 text-base sm:text-lg text-stone-700 leading-relaxed">
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 leading-snug">
              &ldquo;Ogni casa è una storia: la tua viene prima di tutto.&rdquo;
            </h2>
            <p>
              Cresciuto in una famiglia di artigiani edili, Lorenzo Fontana ha
              costruito FCR Casa attorno a un principio semplice: chi investe in
              una ristrutturazione o in una nuova abitazione merita chiarezza
              assoluta, presenza quotidiana in cantiere e rispetto degli impegni.
            </p>
            <p>
              Che si tratti di riqualificare una villa del 1962 in Classe A4 a
              Treviglio, edificare nuove residenze a Trescore Balneario o rinnovare
              una farmacia senza chiuderla un solo giorno a Casirate d&apos;Adda,
              seguiamo ogni opera con lo stesso metodo trasparente.
            </p>
            <ul className="space-y-2.5 pt-3 text-sm sm:text-base text-stone-800">
              <li className="flex items-center gap-2.5">
                <Check size={17} className="text-terracotta shrink-0" />
                Direzione cantiere e coordinamento diretto di tutte le maestranze
              </li>
              <li className="flex items-center gap-2.5">
                <Check size={17} className="text-terracotta shrink-0" />
                Preventivi analitici voce per voce prima dell&apos;avvio lavori
              </li>
              <li className="flex items-center gap-2.5">
                <Check size={17} className="text-terracotta shrink-0" />
                Collaborazione consolidata con architetti e studi tecnici locali
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] w-full overflow-hidden border border-stone-300 bg-stone-200">
            <Image
              src="/images/chi_siamo1.jpg"
              alt="Progettazione tecnica e pianificazione cantiere FCR Casa a Bergamo"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </section>

        {/* Story Split 2 */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-20">
          <div className="lg:col-span-6 order-2 lg:order-1 relative aspect-[4/3] w-full overflow-hidden border border-stone-300 bg-stone-200">
            <Image
              src="/images/chi_siamo2.jpg"
              alt="Dettaglio lavorazione edile in cantiere FCR Casa"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-terracotta">
              Il Fondatore · Lorenzo Fontana
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 leading-snug">
              Precisione esecutiva, materiali durevoli e dialogo diretto.
            </h2>
            <p className="text-base sm:text-lg text-stone-700 leading-relaxed">
              Nulla è lasciato al caso: selezioniamo materiali certificati,
              collaboriamo con studi di progettazione e gestiamo ogni cantiere come
              se fosse casa nostra. Il nostro obiettivo è consegnare spazi
              funzionali, efficienti dal punto di vista energetico e costruiti per
              mantenere valore nel tempo.
            </p>
            <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-stone-300">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-500">
                  Sede Operativa
                </dt>
                <dd className="text-sm font-medium text-stone-900 mt-1">
                  Via Fontanine 6, Brignano Gera d&apos;Adda (BG)
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-500">
                  Partita IVA
                </dt>
                <dd className="font-mono text-sm font-medium text-stone-900 mt-1">
                  {SITE.taxId}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-stone-900 text-stone-50 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-3xl sm:text-4xl text-white mb-3">
              Vuoi conoscerci direttamente sul tuo cantiere?
            </h2>
            <p className="text-stone-300 text-base leading-relaxed">
              Prenota un sopralluogo gratuito in provincia di Bergamo per valutare
              fattibilità, tempi e soluzioni tecniche del tuo progetto.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <Link
              href="/contatti"
              className="inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-hover text-stone-50 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] min-h-[50px]"
            >
              Richiedi sopralluogo gratuito
              <ArrowRight size={15} />
            </Link>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center justify-center gap-2 border border-stone-600 hover:border-white text-stone-100 px-6 py-3.5 font-mono text-sm min-h-[48px]"
            >
              <Phone size={15} className="text-terracotta-muted" />
              {SITE.phoneDisplay}
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
