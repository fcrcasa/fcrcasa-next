import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[80vh] pt-28 pb-20 bg-stone-100 flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta mb-3">
          Errore 404
        </p>
        <h1 className="font-serif text-6xl sm:text-7xl leading-none mb-5 text-stone-900">
          Pagina non trovata
        </h1>
        <p className="text-stone-600 mb-9 leading-relaxed">
          La pagina che stai cercando non esiste o è stata spostata. Torna alla
          home oppure consulta i nostri cantieri e servizi a Bergamo.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-terracotta hover:bg-terracotta-hover text-stone-50 text-xs font-semibold uppercase tracking-[0.14em] transition-colors min-h-[50px]"
        >
          Torna alla Home
          <ArrowRight size={15} />
        </Link>
      </div>
    </main>
  );
}
