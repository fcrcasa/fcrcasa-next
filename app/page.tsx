import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import Hero from "@/components/Hero";
import PortfolioGrid from "@/components/PortfolioGrid";
import MethodTimeline from "@/components/MethodTimeline";
import ProjectEstimator from "@/components/ProjectEstimator";
import GoogleReviews from "@/components/GoogleReviews";
import FaqAccordion from "@/components/FaqAccordion";
import { HOME_FAQS, SITE } from "@/lib/site-data";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "FCR Casa | Impresa Edile Bergamo — Costruzioni e Ristrutturazioni",
  description:
    "Impresa edile a Bergamo e provincia dal 2015. Ristrutturazioni complete chiavi in mano, nuove costruzioni e opere esterne con unico interlocutore. Sopralluogo gratuito.",
  alternates: {
    canonical: "/",
  },
};

const SERVICES = [
  {
    href: "/ristrutturazioni-bergamo",
    eyebrow: "Chiavi in mano",
    title: "Ristrutturazioni complete",
    description:
      "Riqualificazione integrale di appartamenti, ville, bagni e locali commerciali a Bergamo e provincia: demolizioni, impianti certificati, consolidamento strutturale e finiture.",
    image: "/images/villa-treviglio/IMG_3489.jpeg",
    alt: "Ristrutturazione integrale di villa a Treviglio eseguita da FCR Casa",
  },
  {
    href: "/nuove-costruzioni-bergamo",
    eyebrow: "Residenziale · Classe A",
    title: "Nuove costruzioni",
    description:
      "Ville unifamiliari, bifamiliari e abitazioni su misura ad alta efficienza energetica, seguite dalle fondazioni al collaudo finale in sinergia con il tuo progettista.",
    image: "/images/ville-trescore/IMG_1650.JPG",
    alt: "Nuove costruzioni residenziali a Trescore Balneario realizzate da FCR Casa",
  },
  {
    href: "/opere-esterne-bergamo",
    eyebrow: "Strutture & Esterni",
    title: "Opere esterne e tetti",
    description:
      "Rifacimento strutturale di coperture, pavimentazioni esterne, recinzioni, scavi e predisposizione impianti in ambito residenziale, condominiale e industriale.",
    image: "/images/tetto-martinengo/f9f3169b-8051-4096-a5ac-d3628bc3ba94.jpg",
    alt: "Rifacimento copertura e opere esterne a Martinengo realizzate da FCR Casa",
  },
];

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 2);

  return (
    <main className="flex min-h-screen flex-col">
      {/* 1. Architectural Hero + Trust Bar */}
      <Hero />

      {/* 2. Philosophy & 3 Core Services (Using real FCR Casa project photos) */}
      <section className="py-20 lg:py-28 bg-stone-100">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta mb-3">
                Servizi Edili · Bergamo e Provincia
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-stone-900 leading-[1.1]">
                Rigore costruttivo, materia autentica e tempi certi in ogni cantiere.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-base text-stone-600 leading-relaxed">
                Seguiamo ogni fase dell&apos;opera con maestranze selezionate e la
                direzione diretta di Lorenzo Fontana. Dalla consulenza iniziale
                alla consegna, sai sempre chi risponde del cantiere.
              </p>
              <Link
                href="/chi-siamo"
                className="inline-flex items-center gap-1.5 min-h-[44px] py-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-900 hover:text-terracotta transition-colors"
              >
                Conosci Lorenzo Fontana e la nostra storia
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {SERVICES.map((service) => (
              <article
                key={service.href}
                className="group bg-white border border-stone-300/90 hover:border-stone-900 transition-all duration-300 hover:-translate-y-0.5 flex flex-col"
              >
                <Link href={service.href} className="flex flex-col flex-1">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-architectural group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-7 flex flex-col justify-between flex-1 gap-6">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-terracotta mb-2.5">
                        {service.eyebrow}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-[1.7rem] text-stone-900 leading-snug mb-3 group-hover:text-terracotta transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-stone-200 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-stone-900 group-hover:text-terracotta transition-colors">
                      <span>Approfondisci il servizio</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Architectural Portfolio Showcase */}
      <section id="progetti" className="py-20 lg:py-28 bg-stone-50 border-t border-stone-300">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta mb-3">
                Portfolio Selezionato · Cantieri Reali
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-stone-900 leading-[1.1]">
                I nostri cantieri a Bergamo e provincia
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end gap-4">
              <p className="text-base text-stone-600 leading-relaxed lg:text-right">
                Ogni progetto racconta un vincolo reale risolto: classi energetiche
                A4, ristrutturazioni commerciali senza chiusura al pubblico, recuperi
                strutturali completi.
              </p>
              <Link
                href="/i-nostri-lavori"
                className="inline-flex items-center gap-1.5 min-h-[44px] py-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-900 hover:text-terracotta transition-colors"
              >
                Vedi tutti i 6 cantieri documentati
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <PortfolioGrid showFilters={true} />
        </div>
      </section>

      {/* 4. Scroll-Linked Method Timeline */}
      <MethodTimeline />

      {/* 5. Interactive Transparent Project Estimator (Psychological Conversion Centerpiece) */}
      <ProjectEstimator />

      {/* 6. Verified Google Reviews + GEO-Ready FAQ Authority Hub */}
      <section className="py-20 lg:py-28 bg-stone-50 border-t border-stone-300">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Verified Client Reviews */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta mb-3">
                Esperienze Reali · Google Business Profile
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 leading-tight mb-8">
                La fiducia di chi ha già costruito con noi
              </h2>
              <GoogleReviews />
            </div>

            {/* Right: Direct Factual FAQs (High-value for humans & AI Search) */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta mb-3">
                Risposte Chiare · Edilizia a Bergamo
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 leading-tight mb-8">
                Domande frequenti prima di iniziare
              </h2>
              <FaqAccordion items={HOME_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Latest Expert Guides (Blog Internal Linking for SEO Authority) */}
      {recentPosts.length > 0 && (
        <section className="py-20 bg-stone-100 border-t border-stone-300">
          <div className="container mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta mb-2">
                  Guide Tecniche · Dal Cantiere
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-stone-900">
                  Approfondimenti su costi, tempi e scelte edili
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 min-h-[44px] py-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-900 hover:text-terracotta transition-colors"
              >
                Tutte le guide
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recentPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group bg-white border border-stone-300 hover:border-stone-900 transition-colors p-7 lg:p-8 flex flex-col justify-between gap-5"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-500 mb-3">
                      {new Date(post.date).toLocaleDateString("it-IT", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}{" "}
                      · {post.readingTime}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl text-stone-900 leading-snug group-hover:text-terracotta transition-colors mb-3">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                      {post.description}
                    </p>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] py-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-900 group-hover:text-terracotta transition-colors"
                  >
                    Leggi la guida completa
                    <ArrowRight size={14} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Closing Conversion Band */}
      <section className="bg-stone-900 text-stone-50 border-t border-stone-800">
        <div className="container mx-auto py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta-muted mb-4">
                Sopralluogo Gratuito · Provincia di Bergamo
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-white leading-[1.1] mb-5">
                Ogni casa solida nasce da un sopralluogo ben fatto.
              </h2>
              <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl">
                Raccontaci cosa vuoi costruire o ristrutturare. Fissiamo un incontro
                in cantiere con Lorenzo Fontana per valutare fattibilità, tempi e
                costi reali senza impegno.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
              <Link
                href="/contatti"
                className="group w-full sm:w-auto lg:w-full max-w-sm inline-flex items-center justify-center gap-2.5 bg-terracotta hover:bg-terracotta-hover active:scale-[0.98] text-stone-50 px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-all min-h-[54px]"
              >
                Richiedi preventivo guidato
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <a
                href={SITE.phoneHref}
                className="w-full sm:w-auto lg:w-full max-w-sm inline-flex items-center justify-center gap-2 border border-stone-600 hover:border-white text-stone-100 px-8 py-4 font-mono text-sm transition-colors min-h-[54px]"
              >
                <Phone size={16} className="text-terracotta-muted" />
                Chiama {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
