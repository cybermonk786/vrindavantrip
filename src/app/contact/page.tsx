import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us & Cab Bookings",
  description:
    "Contact Vrindavan Trip on +91 70551 77767 or email for instant Mathura & Vrindavan cab bookings, custom family yatras and 24/7 pilgrim support.",
  path: "/contact",
  keywords: [
    "Contact Vrindavan Trip",
    "Mathura taxi booking phone number",
    "Vrindavan tour customer support",
  ],
});

export default function ContactPage() {
  return (
    <div className="py-12 bg-lightBlue/30 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Contact Us", href: "/contact" },
          ]}
        />

        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold text-primaryNavy uppercase tracking-widest block mb-2">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-textDark mb-3">
            Contact Vrindavan Trip for Tour & Cab Bookings
          </h1>
          <p className="text-mutedText">
            We are here to assist you with Mathura & Vrindavan bookings,
            customized Braj itineraries, and 24/7 travel inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-2xl border border-borderLight text-center">
            <div className="w-12 h-12 rounded-full bg-lightBlue mx-auto flex items-center justify-center text-primaryNavy mb-4">
              <Phone className="w-5 h-5 text-goldenYellow" aria-hidden="true" />
            </div>
            <h2 className="font-bold text-textDark text-base mb-1">
              Phone Number
            </h2>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="inline-flex items-center justify-center min-h-11 px-3 text-sm text-primaryNavy font-medium hover:underline"
            >
              {siteConfig.phone}
            </a>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-borderLight text-center">
            <div className="w-12 h-12 rounded-full bg-lightBlue mx-auto flex items-center justify-center text-primaryNavy mb-4">
              <Mail className="w-5 h-5 text-goldenYellow" aria-hidden="true" />
            </div>
            <h2 className="font-bold text-textDark text-base mb-1">
              Email Address
            </h2>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center justify-center min-h-11 px-3 text-sm text-primaryNavy font-medium hover:underline"
            >
              {siteConfig.email}
            </a>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-borderLight text-center">
            <div className="w-12 h-12 rounded-full bg-lightBlue mx-auto flex items-center justify-center text-primaryNavy mb-4">
              <MapPin className="w-5 h-5 text-goldenYellow" aria-hidden="true" />
            </div>
            <h2 className="font-bold text-textDark text-base mb-1">
              Office Location
            </h2>
            <p className="text-sm text-mutedText py-2.5">{siteConfig.address}</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-borderLight text-center space-y-4">
          <h2 className="text-xl font-bold text-textDark">
            Ready to Book Your Braj Pilgrimage Package?
          </h2>
          <p className="text-sm text-mutedText max-w-xl mx-auto">
            Browse our Same Day, 2-Day, and Custom Govardhan-Barsana itineraries
            to submit an instant booking request online.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 min-h-12 bg-goldenYellow text-darkNavy px-6 py-3 rounded-full text-sm font-bold hover:bg-amber-400 transition-colors"
            >
              <span>Explore Mathura & Vrindavan Tour Packages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-12 bg-primaryNavy text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-darkNavy transition-colors"
            >
              <span>Chat on WhatsApp for Custom Trip Pricing</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
