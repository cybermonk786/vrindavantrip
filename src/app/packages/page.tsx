import React from "react";
import type { Metadata } from "next";
import { packagesData, homeFaqsData } from "@/lib/constants";
import PackageCard from "@/components/home/PackageCard";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import FAQSection from "@/components/home/FAQSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { getFAQPageSchema, getTouristTripSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Mathura & Vrindavan Pilgrimage Tour Packages",
  description:
    "Explore Mathura, Vrindavan, Gokul, Govardhan, Barsana & Agra pilgrimage tour packages with private AC vehicles, trusted drivers and clear pricing.",
  path: "/packages",
  keywords: [
    "Mathura Vrindavan packages",
    "Same day Vrindavan tour",
    "Gokul Mathura Agra package",
    "Govardhan Barsana cab tour",
  ],
});

export default function PackagesPage() {
  return (
    <div className="py-12 bg-lightBlue/30 min-h-screen">
      {packagesData.map((pkg) => (
        <JsonLd key={pkg.id} data={getTouristTripSchema(pkg)} />
      ))}
      <JsonLd data={getFAQPageSchema(homeFaqsData)} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Tour Packages", href: "/packages" },
          ]}
        />

        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold text-primaryNavy uppercase tracking-widest block mb-2">
            All Itineraries
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-textDark mb-3">
            Mathura & Vrindavan Pilgrimage Tour Packages
          </h1>
          <p className="text-mutedText">
            Handcrafted spiritual journeys across Braj Bhoomi designed for
            comfort, devotion, and peace of mind.
          </p>
        </div>

        <section aria-labelledby="packages-list-heading">
          <h2 id="packages-list-heading" className="sr-only">
            Available Mathura and Vrindavan Pilgrimage Tour Packages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {packagesData.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </section>
      </div>

      <FAQSection
        faqs={homeFaqsData}
        title="Tour Package Booking FAQs"
        subtitle="Answers on vehicle options, pricing inclusions, and custom pickup points."
      />
    </div>
  );
}
