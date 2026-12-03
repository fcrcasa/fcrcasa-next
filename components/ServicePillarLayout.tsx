import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Phone } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildServiceSchema,
} from "@/components/JsonLd";
import type { ProjectItem } from "@/lib/projects";
import { SITE, type FaqItem } from "@/lib/site-data";

export interface ServicePillarProps {
  path: string;
  breadcrumbName: string;
  serviceType: string;
  schemaName: string;
  schemaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  heroImage: string;
  heroAlt: string;
  wizardServiceParam: string;
  answerCapsuleTitle: string;
  answerCapsuleText: string;
  scopeItems: { title: string; detail: string }[];
  costTable?: {
    title: string;
    rows: { label: string; range: string; notes: string }[];
    disclaimer: string;
  };
  caseStudies: ProjectItem[];
  faqs: FaqItem[];
}

export default function ServicePillarLayout(props: ServicePillarProps) {
  return (
    <main className="pt-28 pb-24 min-h-screen bg-stone-100">
      <JsonLd
        data={buildServiceSchema({
          name: props.schemaName,
          description: props.schemaDescription,
          path: props.path,
          serviceType: props.serviceType,
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: props.breadcrumbName, path: props.path },
        ])}
      />

      <div className="container mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-stone-500">
          <Link href="/" className="hover:text-stone-900">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-stone-900">{props.breadcrumbName}</span>
        </nav>

        {/* Hero Split */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-16 border-b border-stone-300">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
              {props.eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] text-stone-900 leading-[1.08]">
              {props.h1}
            </h1>
            <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
              {props.intro}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href={`/contatti?servizio=${encodeURIComponent(props.wizardServiceParam)}`}
                className="group inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-hover text-stone-50 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] min-h-[52px]"
              >
                Richiedi sopralluogo gratuito
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center gap-2 border border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-stone-50 px-6 py-4 font-mono text-xs tracking-wide transition-colors min-h-[52px]"
              >
                <Phone size={15} />
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] w-full overflow-hidden border border-stone-300 bg-stone-200">
            <Image
              src={props.heroImage}
              alt={props.heroAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </header>

        {/* Direct Technical Answer Capsule (Clear & concise for both humans and AI Search) */}
        <section className="py-14 border-b border-stone-300">
          <div className="bg-stone-200 border-l-4 border-terracotta p-7 sm:p-9 max-w-4xl">
            <h2 className="font-serif text-2xl sm:text-3xl text-stone-900 mb-3">
              {props.answerCapsuleTitle}
            </h2>
            <p className="text-base text-stone-700 leading-relaxed">
              {props.answerCapsuleText}
            </p>
          </div>
        </section>

        {/* Scope of Work Grid */}
        <section className="py-16 border-b border-stone-300">
          <div className="max-w-3xl mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-terracotta mb-2">
              Cosa gestiamo direttamente
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900">
              Lavorazioni eseguite con un unico referente tecnico
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {props.scopeItems.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-stone-300 p-6 space-y-2.5"
              >
                <h3 className="font-serif text-2xl text-stone-900 flex items-start gap-2.5">
                  <Check size={18} className="text-terracotta shrink-0 mt-1.5" />
                  <span>{item.title}</span>
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed pl-7">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Transparent Cost Orientation Table */}
        {props.costTable && (
          <section className="py-16 border-b border-stone-300">
            <div className="max-w-3xl mb-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-terracotta mb-2">
                Orientamento Economico · Bergamo e Provincia
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-stone-900">
                {props.costTable.title}
              </h2>
            </div>

            <div className="overflow-x-auto bg-white border border-stone-300">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-stone-200 border-b border-stone-300 font-mono text-xs uppercase tracking-[0.14em] text-stone-700">
                    <th className="p-4 sm:p-5">Tipologia intervento</th>
                    <th className="p-4 sm:p-5">Forbice indicativa</th>
                    <th className="p-4 sm:p-5">Cosa incide sul prezzo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-sm sm:text-base">
                  {props.costTable.rows.map((row) => (
                    <tr key={row.label}>
                      <td className="p-4 sm:p-5 font-medium text-stone-900">
                        {row.label}
                      </td>
                      <td className="p-4 sm:p-5 font-mono text-terracotta font-semibold whitespace-nowrap">
                        {row.range}
                      </td>
                      <td className="p-4 sm:p-5 text-stone-600">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-stone-500 mt-3 leading-relaxed">
              {props.costTable.disclaimer}
            </p>
          </section>
        )}

        {/* Real Case Studies Proof */}
        <section className="py-16 border-b border-stone-300">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-terracotta mb-2">
                Cantieri Documentati
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-stone-900">
                Interventi reali realizzati da FCR Casa
              </h2>
            </div>
            <Link
              href="/i-nostri-lavori"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-stone-900 hover:text-terracotta"
            >
              Vedi tutto il portfolio
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {props.caseStudies.map((project) => (
              <Link
                key={project.slug}
                href={`/i-nostri-lavori/${project.slug}`}
                className="group bg-white border border-stone-300 hover:border-stone-900 transition-colors flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-200">
                  <Image
                    src={project.coverImage}
                    alt={project.shortTitle}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 lg:p-7 space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-terracotta">
                    {project.location} · {project.year}
                  </p>
                  <h3 className="font-serif text-2xl text-stone-900 group-hover:text-terracotta transition-colors">
                    {project.shortTitle}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Service FAQs */}
        <section className="py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-terracotta mb-2">
              Domande Frequenti
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 mb-4">
              Chiarimenti utili prima del sopralluogo
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Operiamo con sede a Brignano Gera d&apos;Adda in tutta la provincia
              di Bergamo (Bergamo, Treviglio, Casirate d&apos;Adda, Caravaggio,
              Romano di Lombardia, Trescore Balneario, Martinengo, Covo).
            </p>
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion items={props.faqs} />
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-stone-900 text-stone-50 p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white mb-2">
              Richiedi un sopralluogo tecnico gratuito
            </h2>
            <p className="text-stone-300 text-base max-w-2xl">
              Analizziamo il tuo immobile in provincia di Bergamo e prepariamo un
              computo metrico chiaro voce per voce senza impegno.
            </p>
          </div>
          <Link
            href={`/contatti?servizio=${encodeURIComponent(props.wizardServiceParam)}`}
            className="inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-hover text-stone-50 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] min-h-[52px] shrink-0"
          >
            Compila il preventivo guidato
            <ArrowRight size={15} />
          </Link>
        </section>
      </div>
    </main>
  );
}
