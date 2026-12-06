import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Read the Vrindavan Trip Privacy Policy explaining how we collect, use and safeguard your booking details, phone number and travel dates securely.",
  path: "/privacy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Privacy Policy", href: "/privacy" },
          ]}
        />

        <h1 className="text-3xl sm:text-4xl font-extrabold text-textDark mb-6">
          Privacy Policy — {siteConfig.name}
        </h1>

        <div className="space-y-6 text-mutedText leading-relaxed">
          <p>
            At <strong>{siteConfig.name}</strong>, we respect your privacy and
            are committed to protecting the personal information you share when
            inquiring about or booking Mathura, Vrindavan, Gokul, Govardhan,
            Barsana, Nandgaon, or Agra tour packages.
          </p>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-textDark">
              1. Information We Collect
            </h2>
            <p>
              When you submit a package booking request or subscribe to updates,
              we collect only essential trip coordination details such as your
              name, mobile number, preferred travel date, and email address.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-textDark">
              2. How We Use Your Information
            </h2>
            <p>
              Your contact information is used solely to confirm cab
              availability, assign local Braj drivers, share itinerary details,
              and provide customer assistance during your pilgrimage. We do not
              sell or rent traveler contact data to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-textDark">
              3. Contact for Privacy Questions
            </h2>
            <p>
              If you wish to update or remove your booking details, please reach
              us at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-primaryNavy font-medium underline"
              >
                {siteConfig.email}
              </a>{" "}
              or call{" "}
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="text-primaryNavy font-medium underline"
              >
                {siteConfig.phone}
              </a>
              . You can also{" "}
              <Link
                href="/contact"
                className="text-primaryNavy font-medium underline"
              >
                visit our Contact Vrindavan Trip page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
