import { Star, ArrowUpRight } from "lucide-react";
import { SITE, VERIFIED_REVIEWS } from "@/lib/site-data";

export default function GoogleReviews() {
  const featured = VERIFIED_REVIEWS[0];
  const others = VERIFIED_REVIEWS.slice(1);

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-0.5" aria-label="Valutazione 5 stelle su 5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className="fill-terracotta text-terracotta"
              />
            ))}
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-stone-700">
            5,0 su Google · Recensioni verificate
          </span>
        </div>

        <a
          href={SITE.googleBusinessProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 min-h-[44px] py-2 text-xs font-semibold uppercase tracking-[0.12em] text-stone-900 hover:text-terracotta transition-colors"
        >
          Vedi su Google
          <ArrowUpRight size={14} />
        </a>
      </div>

      {/* Featured Verified Review */}
      <blockquote className="bg-white border border-stone-300 p-7 lg:p-8">
        <p className="font-serif text-xl sm:text-2xl text-stone-900 leading-relaxed">
          &ldquo;{featured.text}&rdquo;
        </p>
        <footer className="mt-5 pt-4 border-t border-stone-200 flex items-center justify-between gap-4">
          <div>
            <cite className="not-italic text-sm font-semibold text-stone-900 block">
              {featured.name}
            </cite>
            <span className="text-xs text-stone-500">{featured.context}</span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-terracotta">
            Cliente verificato
          </span>
        </footer>
      </blockquote>

      {/* Additional Verified Reviews */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {others.map((review) => (
          <blockquote
            key={review.id}
            className="bg-stone-50 border border-stone-300/80 p-5 flex flex-col justify-between gap-4"
          >
            <p className="text-sm text-stone-700 leading-relaxed">
              &ldquo;{review.text}&rdquo;
            </p>
            <footer className="pt-3 border-t border-stone-200">
              <cite className="not-italic text-xs font-semibold text-stone-900 block">
                {review.name}
              </cite>
              <span className="text-[11px] text-stone-500">{review.context}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </div>
  );
}
