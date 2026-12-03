import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowRight } from "lucide-react";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";
import { SITE } from "@/lib/site-data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: `${post.title} | FCR Casa Bergamo`,
    description: post.description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${SITE.url}/blog/${slug}`,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || !post.published) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: SITE.founder,
    },
    publisher: {
      "@id": `${SITE.url}/#business`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE.url}/blog/${slug}`,
    },
  };

  return (
    <main className="pt-28 pb-24 min-h-screen bg-stone-50">
      <JsonLd data={articleSchema} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guide", path: "/blog" },
          { name: post.title, path: `/blog/${slug}` },
        ])}
      />

      <div className="container mx-auto max-w-3xl">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 font-mono text-xs text-stone-500 flex items-center gap-2 flex-wrap"
        >
          <Link href="/" className="hover:text-stone-900">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-stone-900">
            Guide
          </Link>
          <span>/</span>
          <span className="text-stone-900 line-clamp-1">{post.title}</span>
        </nav>

        <header className="mb-12 pb-8 border-b border-stone-300">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta mb-4">
            {new Date(post.date).toLocaleDateString("it-IT", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}{" "}
            · {post.readingTime} · A cura di {SITE.founder}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-stone-900 leading-[1.1] mb-5">
            {post.title}
          </h1>
          <p className="text-stone-600 text-lg leading-relaxed">
            {post.description}
          </p>
        </header>

        <article className="prose prose-stone max-w-none prose-headings:font-serif prose-headings:text-stone-900 prose-headings:font-normal prose-p:text-stone-700 prose-p:leading-relaxed prose-a:text-terracotta prose-a:underline hover:prose-a:text-stone-900 prose-strong:text-stone-900 prose-li:text-stone-700 prose-h2:text-3xl prose-h3:text-2xl prose-h2:mt-10 prose-h3:mt-8 prose-table:border prose-table:border-stone-300 prose-th:bg-stone-200 prose-th:p-3 prose-td:p-3 prose-td:border-t prose-td:border-stone-200">
          <MDXRemote
            source={post.content}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
              },
            }}
          />
        </article>

        <section className="mt-16 p-8 sm:p-10 bg-stone-200 border border-stone-300">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta mb-2">
            Sopralluogo Gratuito · Bergamo e Provincia
          </p>
          <h2 className="font-serif text-3xl text-stone-900 mb-3">
            Hai un progetto simile in provincia di Bergamo?
          </h2>
          <p className="text-stone-700 mb-6 leading-relaxed">
            Richiedi un sopralluogo gratuito e un computo metrico dettagliato voce
            per voce senza impegno. Rispondiamo entro 24 ore lavorative.
          </p>
          <Link
            href="/contatti"
            className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-hover text-stone-50 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] min-h-[48px]"
          >
            Richiedi preventivo gratuito
            <ArrowRight size={15} />
          </Link>
        </section>
      </div>
    </main>
  );
}
