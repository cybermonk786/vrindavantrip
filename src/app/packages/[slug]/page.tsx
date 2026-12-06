import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { packagesData, getPackageBySlug } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import { getFAQPageSchema, getTouristTripSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import PackageBookingForm from "@/components/packages/PackageBookingForm";

interface PackageDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return packagesData.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({
  params,
}: PackageDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  return buildPageMetadata({
    title: pkg.seoTitle,
    description: pkg.seoDescription,
    path: `/packages/${pkg.slug}`,
    image: pkg.image,
    imageAlt: pkg.imageAlt,
    keywords: [pkg.title, pkg.category, ...pkg.highlights],
  });
}

export default async function PackageDetailPage({
  params,
}: PackageDetailPageProps) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-neutral-50 px-4 sm:px-6 py-8">
      <JsonLd data={getTouristTripSchema(pkg)} />
      {pkg.faqs.length > 0 && <JsonLd data={getFAQPageSchema(pkg.faqs)} />}

      <div className="max-w-6xl mx-auto">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Tour Packages", href: "/packages" },
            { name: pkg.shortTitle, href: `/packages/${pkg.slug}` },
          ]}
        />

        <Link
          href="/packages"
          className="text-xs sm:text-sm text-neutral-600 hover:text-neutral-900 inline-flex items-center min-h-11 gap-1 mb-4 font-medium transition-colors"
        >
          ← Back to All Mathura & Vrindavan Tour Packages
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl shadow-sm border border-neutral-200/80 overflow-hidden p-3 sm:p-4">
              <div className="relative h-64 sm:h-96 w-full rounded-xl overflow-hidden bg-neutral-100">
                <Image
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-neutral-900 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm">
                  {pkg.category}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-neutral-200/80 p-6 sm:p-8 space-y-4">
              <div>
                <span className="inline-block bg-sky-100 text-sky-800 text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider mb-3">
                  {pkg.duration}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                  {pkg.title}
                </h1>
                <div className="mt-2 text-xl sm:text-2xl font-bold text-amber-700">
                  {pkg.price}{" "}
                  <span className="text-xs font-normal text-neutral-500">
                    / per package ({pkg.vehicle})
                  </span>
                </div>
              </div>

              <div>
                <h2 className="text-base font-bold text-neutral-900 mb-1">
                  Package Overview
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {pkg.description}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-neutral-200/80 p-6 sm:p-8 space-y-4">
              <h2 className="text-base font-bold text-neutral-900">
                Key Temple & Sightseeing Highlights
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-center gap-3 bg-lightBlue/40 border border-borderLight p-3.5 rounded-xl text-neutral-800 text-sm font-medium"
                  >
                    <span className="text-primaryNavy font-bold shrink-0" aria-hidden="true">
                      •
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-neutral-200/80 p-6 sm:p-8 space-y-4">
              <h2 className="text-base font-bold text-neutral-900">
                Suggested Pilgrimage Itinerary
              </h2>
              <ol className="space-y-3 list-decimal list-inside text-sm sm:text-base text-neutral-600 leading-relaxed">
                {pkg.itinerary.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-neutral-200/80 p-6 sm:p-8 space-y-4">
              <h2 className="text-base font-bold text-neutral-900">
                Package Inclusions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.inclusions.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 bg-neutral-50 border border-neutral-100 p-3.5 rounded-xl text-neutral-700 text-sm font-medium"
                  >
                    <span className="text-emerald-600 font-bold shrink-0" aria-hidden="true">
                      ✓
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {pkg.faqs.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-neutral-200/80 p-6 sm:p-8 space-y-4">
                <h2 className="text-base font-bold text-neutral-900">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {pkg.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="border-b border-neutral-100 last:border-b-0 pb-4 last:pb-0"
                    >
                      <h3 className="text-sm font-bold text-neutral-900 mb-1">
                        {faq.question}
                      </h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Sticky Booking Card */}
          <div className="lg:col-span-1 lg:sticky lg:top-24">
            <PackageBookingForm
              packageTitle={pkg.title}
              duration={pkg.duration}
              price={pkg.price}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
