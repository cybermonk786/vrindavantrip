import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { blogPostsData } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Mathura & Vrindavan Travel Blog & Guides",
  description:
    "Read expert Mathura and Vrindavan travel guides covering temple darshan timings, Holi and Janmashtami festival tips, routes and cab booking advice.",
  path: "/blog",
  keywords: [
    "Vrindavan temple timings guide",
    "Best time to visit Mathura Vrindavan",
    "Braj Holi travel tips",
    "Mathura pilgrimage blog",
  ],
});

export default function BlogPage() {
  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Travel Blog & Guides", href: "/blog" },
          ]}
        />

        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold text-primaryNavy uppercase tracking-widest block mb-2">
            Travel Articles
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-textDark mb-3">
            Mathura & Vrindavan Pilgrimage Blog & Guides
          </h1>
          <p className="text-mutedText">
            Everything you need to know about temple timings, festivals, and
            travel planning before visiting Mathura and Vrindavan.
          </p>
        </div>

        <div className="space-y-8">
          {blogPostsData.map((post) => (
            <article
              key={post.id}
              className="bg-lightBlue/30 rounded-2xl border border-borderLight overflow-hidden grid grid-cols-1 md:grid-cols-12"
            >
              <div className="relative h-56 md:h-auto md:col-span-4 bg-gray-100">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 md:col-span-8 flex flex-col">
                <span className="text-xs font-semibold text-primaryNavy block mb-2">
                  {post.category} • {post.publishedLabel} • {post.readTime}
                </span>
                <h2 className="text-xl font-bold text-textDark mb-3">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-primaryNavy transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="text-mutedText text-sm mb-5 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="mt-auto">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 min-h-11 text-primaryNavy font-bold text-sm hover:underline underline-offset-4"
                  >
                    <span>Read {post.shortTitle}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
