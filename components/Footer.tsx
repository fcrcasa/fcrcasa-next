import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-200 pb-24 lg:pb-0 border-t border-stone-800">
      <div className="container mx-auto py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-stone-800">
          {/* Brand & NAP Entity */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center min-h-[44px]">
              <span className="font-serif text-3xl tracking-[0.06em] text-white">
                FCR CASA
              </span>
            </Link>
            <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
              {SITE.legalName}. Impresa edile fondata nel {SITE.foundingYear} da{" "}
              {SITE.founder}. Nuove costruzioni, ristrutturazioni chiavi in mano e
              opere esterne a Bergamo e provincia.
            </p>
            <div className="pt-2 space-y-1 text-sm text-stone-300">
              <p className="flex items-start gap-2.5 py-2">
                <MapPin size={16} className="text-terracotta shrink-0 mt-0.5" />
                <span>
                  {SITE.address.street}, {SITE.address.postalCode}{" "}
                  {SITE.address.city} ({SITE.address.province})
                </span>
              </p>
              <a
                href={SITE.phoneHref}
                className="flex items-center gap-2.5 min-h-[44px] hover:text-white transition-colors font-mono"
              >
                <Phone size={16} className="text-terracotta shrink-0" />
                {SITE.phoneDisplay}
              </a>
              <a
                href={SITE.emailHref}
                className="flex items-center gap-2.5 min-h-[44px] hover:text-white transition-colors"
              >
                <Mail size={16} className="text-terracotta shrink-0" />
                {SITE.email}
              </a>
            </div>
          </div>

          {/* Servizi SEO Pillar Links */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-stone-400 mb-3">
              Servizi Edili
            </h2>
            <ul className="space-y-0.5 text-sm">
              <li>
                <Link
                  href="/ristrutturazioni-bergamo"
                  className="inline-flex items-center min-h-[44px] text-stone-300 hover:text-white transition-colors"
                >
                  Ristrutturazioni a Bergamo
                </Link>
              </li>
              <li>
                <Link
                  href="/nuove-costruzioni-bergamo"
                  className="inline-flex items-center min-h-[44px] text-stone-300 hover:text-white transition-colors"
                >
                  Nuove costruzioni a Bergamo
                </Link>
              </li>
              <li>
                <Link
                  href="/opere-esterne-bergamo"
                  className="inline-flex items-center min-h-[44px] text-stone-300 hover:text-white transition-colors"
                >
                  Opere esterne e rifacimento tetti
                </Link>
              </li>
              <li>
                <Link
                  href="/i-nostri-lavori"
                  className="inline-flex items-center min-h-[44px] text-stone-300 hover:text-white transition-colors"
                >
                  Portfolio cantieri realizzati
                </Link>
              </li>
            </ul>
          </div>

          {/* Azienda & Guide */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-stone-400 mb-3">
              Azienda
            </h2>
            <ul className="space-y-0.5 text-sm">
              <li>
                <Link
                  href="/chi-siamo"
                  className="inline-flex items-center min-h-[44px] text-stone-300 hover:text-white transition-colors"
                >
                  Chi siamo
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="inline-flex items-center min-h-[44px] text-stone-300 hover:text-white transition-colors"
                >
                  Guide e costi edilizia
                </Link>
              </li>
              <li>
                <Link
                  href="/contatti"
                  className="inline-flex items-center min-h-[44px] text-stone-300 hover:text-white transition-colors"
                >
                  Richiedi sopralluogo
                </Link>
              </li>
              <li>
                <a
                  href={SITE.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[44px] text-stone-300 hover:text-white transition-colors"
                >
                  Recensioni Google
                  <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>

          {/* Aree Servite */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-stone-400 mb-5">
              Zone Operative
            </h2>
            <p className="text-sm text-stone-400 leading-relaxed">
              Operiamo con sede a Brignano Gera d&apos;Adda in tutta la provincia
              di Bergamo: Bergamo città, Treviglio, Casirate d&apos;Adda,
              Caravaggio, Romano di Lombardia, Martinengo, Covo, Trescore
              Balneario, Dalmine e Seriate.
            </p>
            <p className="font-mono text-xs text-stone-500 mt-4">
              Orari: {SITE.hours}
            </p>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            © {new Date().getFullYear()} {SITE.legalName} — P.IVA {SITE.taxId} —
            Tutti i diritti riservati.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center min-h-[44px] hover:text-stone-200 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/cookie-policy"
              className="inline-flex items-center min-h-[44px] hover:text-stone-200 transition-colors"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
