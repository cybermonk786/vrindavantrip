import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Review Vrindavan Trip Terms and Conditions for Mathura & Vrindavan tour package bookings, private AC cab usage, pricing, inclusions and changes.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Terms & Conditions", href: "/terms" },
          ]}
        />

        <h1 className="text-3xl sm:text-4xl font-extrabold text-textDark mb-6">
          Terms & Conditions — {siteConfig.name}
        </h1>

        <div className="space-y-6 text-mutedText leading-relaxed">
          <p>
            These terms govern tour package inquiries and private vehicle
            bookings arranged with <strong>{siteConfig.name}</strong> across
            Mathura, Vrindavan, Gokul, Govardhan, Barsana, Nandgaon, and Agra.
          </p>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-textDark">
              1. Package Pricing & Confirmations
            </h2>
            <p>
              Displayed starting prices represent base private AC sedan
              itineraries during standard travel dates. Final quotes may adjust
              for SUVs, tempo travellers, hotel upgrades, or peak festival dates
              such as Holi and Janmashtami, and are confirmed transparently
              before your journey begins.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-textDark">
              2. Temple Timings & Local Access
            </h2>
            <p>
              Darshan hours at Banke Bihari Temple, Prem Mandir, Shri Krishna
              Janmabhoomi, and Braj shrines follow temple trust schedules and
              local traffic advisories. Our drivers coordinate drop-offs at the
              nearest permitted parking or e-rickshaw access points.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-textDark">
              3. Cancellations & Support
            </h2>
            <p>
              For rescheduling or booking updates, contact our 24/7 pilgrim
              support team on{" "}
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="text-primaryNavy font-medium underline"
              >
                {siteConfig.phone}
              </a>{" "}
              or{" "}
              <Link
                href="/packages"
                className="text-primaryNavy font-medium underline"
              >
                browse our Mathura & Vrindavan tour packages
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
