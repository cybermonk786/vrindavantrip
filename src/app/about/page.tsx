import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "About Vrindavan Trip",
  description:
    "Learn about Vrindavan Trip, your trusted Mathura & Vrindavan pilgrimage travel partner offering safe private AC cabs, local drivers & custom tours.",
  path: "/about",
  keywords: [
    "About Vrindavan Trip",
    "Mathura travel agency",
    "Vrindavan pilgrimage cab service",
  ],
});

export default function AboutPage() {
  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "About Us", href: "/about" },
          ]}
        />

        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold text-primaryNavy uppercase tracking-widest block mb-2">
            About Our Company
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-textDark mb-4">
            About Vrindavan Trip — Your Trusted Braj Pilgrimage Partner
          </h1>
          <p className="text-mutedText">
            Har Safar bharose par — Our motto and commitment to every pilgrim.
          </p>
        </div>

        <div className="relative h-64 sm:h-80 w-full rounded-3xl overflow-hidden shadow-md border border-borderLight mb-10">
          <Image
            src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=1200"
            alt="Illuminated Prem Mandir temple in Vrindavan during evening darshan"
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
            priority
          />
        </div>

        <div className="prose max-w-none text-mutedText space-y-6 leading-relaxed">
          <p>
            <strong>{siteConfig.name}</strong> is a dedicated pilgrimage travel
            and private cab service provider based in Mathura, Uttar Pradesh,
            specializing in tours across Mathura, Vrindavan, Gokul, Govardhan,
            Barsana, Nandgaon, and Agra.
          </p>
          <p>
            We understand that a journey to Braj Bhoomi is not merely a
            vacation, but a sacred pilgrimage of the soul. Our mission is to
            remove all logistical friction so your family and senior citizens can
            focus entirely on devotion and peaceful darshan.
          </p>
          <h2 className="text-2xl font-bold text-textDark pt-4">
            Why Pilgrims Trust Vrindavan Trip
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Private air-conditioned sedans, SUVs, and tempo travellers with
              experienced, polite local Braj drivers.
            </li>
            <li>
              Well-planned itineraries timed around morning and evening darshans
              at Banke Bihari, Prem Mandir, Krishna Janmabhoomi, and ISKCON.
            </li>
            <li>Transparent pricing with zero hidden charges.</li>
            <li>24/7 customer assistance throughout your yatra.</li>
          </ul>

          <div className="pt-6 flex flex-wrap gap-4">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 min-h-12 bg-goldenYellow text-darkNavy px-6 py-3 rounded-full font-bold text-sm hover:bg-amber-400 transition-colors no-underline"
            >
              <span>Explore Our Mathura & Vrindavan Tour Packages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 min-h-12 bg-primaryNavy text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-darkNavy transition-colors no-underline"
            >
              <span>Contact Us for Custom Yatra Quotes</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
