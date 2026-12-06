import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { blogPostsData, getBlogPostBySlug } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import { getBlogPostingSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPostsData.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return buildPageMetadata({
    title: post.shortTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    image: post.image,
    imageAlt: post.imageAlt,
    type: "article",
    publishedTime: post.publishedAt,
    keywords: [post.category, post.shortTitle, "Vrindavan travel guide"],
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="py-12 bg-white min-h-screen">
      <JsonLd data={getBlogPostingSchema(post)} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Travel Blog", href: "/blog" },
            { name: post.shortTitle, href: `/blog/${post.slug}` },
          ]}
        />

        <header className="mb-8">
          <div className="text-xs font-semibold text-primaryNavy uppercase tracking-wider mb-3">
            {post.category} • {post.publishedLabel} • {post.readTime}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-textDark leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-mutedText leading-relaxed">
            {post.excerpt}
          </p>
        </header>

        <div className="relative h-72 sm:h-96 w-full rounded-3xl overflow-hidden border border-borderLight shadow-sm mb-10 bg-gray-100">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-8 text-mutedText leading-relaxed">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-2xl font-bold text-textDark">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-12 p-6 sm:p-8 bg-lightBlue/40 rounded-2xl border border-borderLight flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-textDark">
              Planning Your Mathura & Vrindavan Yatra?
            </h2>
            <p className="text-sm text-mutedText mt-1">
              Book a private AC cab with an experienced local Braj driver.
            </p>
          </div>
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 min-h-11 bg-goldenYellow text-darkNavy px-5 py-2.5 rounded-full text-sm font-bold hover:bg-amber-400 transition-colors shrink-0"
          >
            <span>Explore Mathura & Vrindavan Tour Packages</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </div>
  );
}
