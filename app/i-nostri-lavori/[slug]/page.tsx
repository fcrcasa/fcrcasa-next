import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/lib/projects";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const pageTitle = `${project.title} | FCR Casa Bergamo`;
  const pageDesc = `${project.subtitle} ${project.summary}`.slice(0, 158);
  const heroImg = project.heroImages[0] || project.coverImage;

  return {
    title: pageTitle,
    description: pageDesc,
    alternates: {
      canonical: `/i-nostri-lavori/${slug}`,
    },
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: `https://fcrcasa.it/i-nostri-lavori/${slug}`,
      type: "article",
      images: [
        {
          url: heroImg,
          width: 1200,
          height: 800,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDesc,
      images: [heroImg],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <main className="pt-28 pb-24 min-h-screen bg-stone-100">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "I nostri lavori", path: "/i-nostri-lavori" },
          { name: project.shortTitle, path: `/i-nostri-lavori/${project.slug}` },
        ])}
      />

      <div className="container mx-auto">
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-stone-500 flex items-center flex-wrap gap-2">
          <Link href="/" className="hover:text-stone-900">
            Home
          </Link>
          <span>/</span>
          <Link href="/i-nostri-lavori" className="hover:text-stone-900">
            I nostri lavori
          </Link>
          <span>/</span>
          <span className="text-stone-900">{project.location}</span>
        </nav>

        {/* Project Header */}
        <header className="max-w-4xl mb-12">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-terracotta mb-4">
            <span>{project.categoryLabel}</span>
            <span>·</span>
            <span>{project.location}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-stone-900 leading-[1.08] mb-5">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl text-stone-600 leading-relaxed">
            {project.subtitle}
          </p>
        </header>

        {/* Hero Photography Pair */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {project.heroImages.slice(0, 2).map((img, idx) => (
            <div
              key={img}
              className="relative w-full aspect-[4/3] overflow-hidden border border-stone-300 bg-stone-200"
            >
              <Image
                src={img}
                alt={`${project.shortTitle} — vista ${idx + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority={idx === 0}
              />
            </div>
          ))}
        </div>

        {/* Technical Specs + Narrative Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Left Sticky Technical Data Sheet (Excellent for human trust & AI RAG extraction) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-white border border-stone-300 p-7">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-terracotta mb-5">
              Scheda Tecnica Cantiere
            </h2>
            <dl className="divide-y divide-stone-200">
              {project.technicalData.map((item) => (
                <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone-500">
                    {item.label}
                  </dt>
                  <dd className="text-sm sm:text-base text-stone-900 font-medium mt-1 leading-relaxed">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 pt-6 border-t border-stone-200">
              <Link
                href={`/contatti?servizio=${encodeURIComponent(project.categoryLabel)}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-hover text-stone-50 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] min-h-[48px]"
              >
                Richiedi un intervento simile
                <ArrowRight size={14} />
              </Link>
            </div>
          </aside>

          {/* Right Narrative + Gallery */}
          <div className="lg:col-span-8 space-y-14">
            <article className="space-y-5 text-base sm:text-lg text-stone-700 leading-relaxed">
              <h2 className="font-serif text-3xl text-stone-900">
                La sfida tecnica e la soluzione adottata
              </h2>
              {project.description.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </article>

            {project.galleryImages.length > 0 && (
              <div>
                <h2 className="font-serif text-3xl text-stone-900 mb-6">
                  Documentazione fotografica di cantiere
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {project.galleryImages.map((img, idx) => (
                    <div
                      key={img}
                      className="relative aspect-square overflow-hidden border border-stone-300 bg-stone-200"
                    >
                      <Image
                        src={img}
                        alt={`${project.shortTitle} — dettaglio cantiere ${idx + 1}`}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        loading="lazy"
                        className="object-cover hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Projects & Back Navigation */}
        <section className="pt-12 border-t border-stone-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h2 className="font-serif text-3xl text-stone-900">
              Altri cantieri realizzati in provincia di Bergamo
            </h2>
            <Link
              href="/i-nostri-lavori"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-900 hover:text-terracotta"
            >
              <ArrowLeft size={14} />
              Torna a tutti i lavori
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/i-nostri-lavori/${item.slug}`}
                className="group bg-white border border-stone-300 hover:border-stone-900 p-6 flex flex-col sm:flex-row gap-5 items-center transition-colors"
              >
                <div className="relative w-full sm:w-40 aspect-[4/3] shrink-0 overflow-hidden bg-stone-200">
                  <Image
                    src={item.coverImage}
                    alt={item.shortTitle}
                    fill
                    sizes="160px"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-terracotta mb-1">
                    {item.location}
                  </p>
                  <h3 className="font-serif text-xl text-stone-900 group-hover:text-terracotta transition-colors">
                    {item.shortTitle}
                  </h3>
                  <p className="text-xs text-stone-600 mt-1.5">{item.highlightSpec}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
