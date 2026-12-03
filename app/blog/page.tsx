import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Guide Edilizia Bergamo | FCR Casa — Costi, Tempi e Consigli Tecnici",
  description:
    "Guide pratiche scritte dal cantiere su quanto costa ristrutturare casa a Bergamo, come scegliere un'impresa edile affidabile e come pianificare nuove costruzioni.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="pt-28 pb-24 min-h-screen bg-stone-100">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guide", path: "/blog" },
        ])}
      />

      <div className="container mx-auto">
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-stone-500">
          <Link href="/" className="hover:text-stone-900">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-stone-900">Guide</span>
        </nav>

        <header className="max-w-3xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta mb-3">
            Guide Tecniche · Dal Cantiere
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-stone-900 leading-[1.08] mb-5">
            Guide su ristrutturazioni e costruzioni a Bergamo
          </h1>
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            Approfondimenti concreti basati sulla nostra esperienza sul campo:
            costi al metro quadro, pratiche edilizie, contratti e consigli per
            evitare errori prima di aprire un cantiere.
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="text-stone-600 text-base">
            Nessuna guida pubblicata al momento.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group bg-white border border-stone-300 hover:border-stone-900 transition-all duration-300 hover:-translate-y-0.5 flex flex-col"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="p-7 lg:p-8 flex flex-col justify-between flex-1 gap-6"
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
                    <h2 className="font-serif text-2xl sm:text-[1.65rem] text-stone-900 leading-snug mb-3 group-hover:text-terracotta transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                      {post.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-stone-200 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-stone-900 group-hover:text-terracotta transition-colors">
                    Leggi la guida
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
