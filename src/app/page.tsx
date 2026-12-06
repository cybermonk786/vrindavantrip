import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import BenefitsBar from "@/components/home/BenefitsBar";
import PopularPackages from "@/components/home/PopularPackages";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import AboutPreview from "@/components/home/AboutPreview";
import BrandQuote from "@/components/home/BrandQuote";
import Destinations from "@/components/home/Destinations";
import FAQSection from "@/components/home/FAQSection";
import Newsletter from "@/components/home/Newsletter";
import JsonLd from "@/components/seo/JsonLd";
import { homeFaqsData } from "@/lib/constants";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo";
import { getFAQPageSchema, getWebSiteSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.name} | Mathura & Vrindavan Pilgrimage Tour Packages`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
  keywords: [
    "Vrindavan pilgrimage tour packages",
    "Mathura Vrindavan same day tour",
    "Banke Bihari Prem Mandir tour",
    "Mathura taxi and cab booking",
  ],
});

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <JsonLd data={getWebSiteSchema()} />
      <JsonLd data={getFAQPageSchema(homeFaqsData)} />
      <Hero />
      <BenefitsBar />
      <PopularPackages />
      <WhyChooseUs />
      <AboutPreview />
      <BrandQuote />
      <Destinations />
      <FAQSection
        faqs={homeFaqsData}
        title="Mathura & Vrindavan Pilgrimage FAQs"
        subtitle="Common questions about private cab tours, temple timings, and customizable Braj itineraries."
      />
      <Newsletter />
    </div>
  );
}
