import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Clock, User } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { blogPosts } from "@/data/blogPosts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Corporate gifting insights, trends, how-to guides, and expert perspectives from the SDV Ventures team. Stay ahead in the gifting game.",
  openGraph: {
    title: "Blog | SDV Ventures",
    description:
      "Expert insights on corporate gifting — trends, strategy, sustainability, and more from SDV Ventures.",
    ...OG_DEFAULTS,
    url: "/blog",
  },
  alternates: { canonical: "/blog" },
};

const categoryColors: Record<string, string> = {
  Insights: "bg-primary/10 text-primary",
  "How-To": "bg-accent/10 text-accent",
  Trends: "bg-surface text-text-muted",
  Strategy: "bg-primary/10 text-primary",
  Sustainability: "bg-accent/10 text-accent",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Insights & Guides"
        subtitle="Expert perspectives on corporate gifting — trends, strategy, and practical guides from the SDV Ventures team."
        breadcrumb={[{ label: "Blog", href: "/blog" }]}
      />

      <section id="blog-grid" className="py-16 md:py-24 bg-background" aria-label="Blog posts">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Latest Articles"
            title="From the SDV Ventures Blog"
            subtitle="Practical insights and expert thinking on the art and strategy of corporate gifting."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                aria-label={`Read: ${post.title}`}
                className="group block rounded-2xl overflow-hidden border border-border bg-background shadow-md hover:shadow-xl transition-shadow"
              >
                {/* Image */}
                <div className="relative h-52 bg-surface overflow-hidden">
                  <Image
                    src={post.imagePath}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
                  <span
                    className={`absolute top-4 left-4 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${categoryColors[post.category] ?? "bg-surface text-text-muted"}`}
                  >
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h2 className="font-heading font-semibold text-text-primary text-base leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-text-muted text-sm leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-text-muted text-xs">
                    <span className="flex items-center gap-1">
                      <User size={12} aria-hidden="true" /> {post.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} aria-hidden="true" /> {post.readTime} min read
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
