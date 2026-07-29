import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, User, ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/home/CTASection";
import { blogPosts } from "@/data/blogPosts";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      ...OG_DEFAULTS,
      title: `${post.title} | SDV Ventures Blog`,
      description: post.excerpt,
      // Overrides the shared default: this route is an article, not a page.
      type: "article",
      url: `/blog/${post.slug}`,
    },
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <>
      <PageHero
        title={post.title}
        subtitle={post.excerpt}
        breadcrumb={[
          { label: "Blog", href: "/blog" },
          { label: post.title, href: `/blog/${post.slug}` },
        ]}
      />

      <article className="py-16 md:py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-4 text-text-muted text-sm mb-10 pb-8 border-b border-border">
            <span className="flex items-center gap-1.5">
              <User size={14} aria-hidden="true" /> {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} aria-hidden="true" /> {post.readTime} min read
            </span>
            <span className="px-3 py-0.5 rounded-full bg-accent/10 text-accent text-xs font-semibold">
              {post.category}
            </span>
          </div>

          {/* Hero image */}
          <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden bg-surface mb-10 shadow-md">
            <Image
              src={post.imagePath}
              alt={post.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Article body */}
          <div className="space-y-5">
            {post.body.split("\n\n").map((block, idx) => {
              const isBold = block.startsWith("**") && block.includes("**");
              if (isBold) {
                const rendered = block.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
                return (
                  <p
                    key={idx}
                    className="text-text-primary text-base leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: rendered }}
                  />
                );
              }
              const rendered = block.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
              return (
                <p
                  key={idx}
                  className="text-text-muted text-base leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: rendered }}
                />
              );
            })}
          </div>

          {/* Back link */}
          <div className="mt-12 pt-8 border-t border-border">
            <Link
              href="/blog"
              aria-label="Back to all blog posts"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
            >
              <ArrowLeft size={16} aria-hidden="true" /> Back to all articles
            </Link>
          </div>
        </div>
      </article>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="py-16 bg-surface border-t border-border" aria-label="Related posts">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-6 text-center">
              Keep Reading
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blog/${rel.slug}`}
                  aria-label={`Read: ${rel.title}`}
                  className="group block rounded-2xl overflow-hidden border border-border bg-background shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="relative h-40 bg-surface overflow-hidden">
                    <Image
                      src={rel.imagePath}
                      alt={rel.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-accent text-xs font-semibold uppercase tracking-widest">
                      {rel.category}
                    </span>
                    <h3 className="font-heading font-semibold text-text-primary text-sm mt-1 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                      {rel.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
