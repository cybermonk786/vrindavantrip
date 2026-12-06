import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Clock, MapPin, Calendar, ArrowRight } from "lucide-react";
import {
  destinationsData,
  packagesData,
  getDestinationBySlug,
} from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import { getTouristAttractionSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import PackageCard from "@/components/home/PackageCard";

interface DestinationDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return destinationsData.map((dest) => ({
    slug: dest.slug,
  }));
}

export async function generateMetadata({
  params,
}: DestinationDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);

  if (!dest) {
    notFound();
  }

  return buildPageMetadata({
    title: `${dest.name} Darshan & Travel Guide`,
    description: dest.seoDescription,
    path: `/destinations/${dest.slug}`,
    image: dest.image,
    imageAlt: dest.imageAlt,
    keywords: [
      dest.name,
      `${dest.name} darshan timings`,
      `${dest.name} Vrindavan Mathura tour`,
      "Braj pilgrimage destinations",
    ],
  });
}

export default async function DestinationDetailPage({
  params,
}: DestinationDetailPageProps) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);

  if (!dest) {
    notFound();
  }

  return (
    <div className="py-12 bg-lightBlue/30 min-h-screen">
      <JsonLd data={getTouristAttractionSchema(dest)} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Destinations", href: "/destinations" },
            { name: dest.name, href: `/destinations/${dest.slug}` },
          ]}
        />

        <div className="bg-white rounded-3xl overflow-hidden border border-borderLight shadow-sm mb-12">
          <div className="relative h-72 sm:h-96 w-full bg-gray-100">
            <Image
              src={dest.image}
              alt={dest.imageAlt}
              fill
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover"
              priority
            />
          </div>

          <div className="p-6 sm:p-10 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primaryNavy uppercase tracking-wider mb-2">
                <MapPin className="w-4 h-4 text-goldenYellow" aria-hidden="true" />
                <span>{dest.location}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-textDark mb-4">
                {dest.name} — Pilgrimage & Darshan Guide
              </h1>
              <p className="text-base text-mutedText leading-relaxed">
                {dest.longDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-lightBlue/40 p-5 rounded-2xl border border-borderLight">
                <div className="flex items-center gap-2 text-primaryNavy font-bold text-sm mb-1">
                  <Clock className="w-4 h-4 text-goldenYellow" aria-hidden="true" />
                  <h2>Typical Darshan Timings</h2>
                </div>
                <p className="text-sm text-mutedText">{dest.timings}</p>
              </div>
              <div className="bg-lightBlue/40 p-5 rounded-2xl border border-borderLight">
                <div className="flex items-center gap-2 text-primaryNavy font-bold text-sm mb-1">
                  <Calendar className="w-4 h-4 text-goldenYellow" aria-hidden="true" />
                  <h2>Best Time to Visit</h2>
                </div>
                <p className="text-sm text-mutedText">{dest.bestTimeToVisit}</p>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-textDark mb-3">
                Highlights for Pilgrims
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {dest.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 bg-neutral-50 border border-borderLight p-3.5 rounded-xl text-sm text-textDark"
                  >
                    <span className="text-primaryNavy font-bold" aria-hidden="true">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 min-h-12 bg-goldenYellow text-darkNavy px-6 py-3 rounded-full font-bold text-sm hover:bg-amber-400 transition-colors"
              >
                <span>Explore Tour Packages Visiting {dest.name}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 min-h-12 bg-primaryNavy text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-darkNavy transition-colors"
              >
                <span>Request a Custom Cab for {dest.name}</span>
              </Link>
            </div>
          </div>
        </div>

        <section aria-labelledby="related-packages-heading">
          <h2
            id="related-packages-heading"
            className="text-2xl sm:text-3xl font-extrabold text-textDark mb-6"
          >
            Recommended Mathura & Vrindavan Tour Packages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {packagesData.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
