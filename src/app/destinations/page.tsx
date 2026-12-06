import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { destinationsData } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Sacred Mathura & Vrindavan Destinations",
  description:
    "Discover sacred temples and pilgrimage sites across Mathura & Vrindavan including Prem Mandir, Banke Bihari, Yamuna Ghat, Govardhan & Barsana.",
  path: "/destinations",
  keywords: [
    "Vrindavan temples list",
    "Mathura sightseeing places",
    "Prem Mandir Banke Bihari Barsana",
    "Braj Mandal pilgrimage destinations",
  ],
});

export default function DestinationsPage() {
  return (
    <div className="py-12 bg-lightBlue/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Destinations", href: "/destinations" },
          ]}
        />

        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold text-primaryNavy uppercase tracking-widest block mb-2">
            Braj Mandal Guide
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-textDark mb-3">
            Sacred Destinations in Mathura & Vrindavan
          </h1>
          <p className="text-mutedText">
            Explore darshan timings, spiritual significance, and private cab
            itineraries for every revered shrine in Braj Bhoomi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinationsData.map((dest) => (
            <article
              key={dest.id}
              className="bg-white rounded-2xl overflow-hidden border border-borderLight shadow-sm hover:shadow-lg transition-all flex flex-col"
            >
              <div className="relative h-56 w-full bg-gray-100">
                <Image
                  src={dest.image}
                  alt={dest.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col grow">
                <div className="flex items-center gap-1.5 text-xs text-primaryNavy font-semibold mb-2">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{dest.location}</span>
                </div>
                <h2 className="text-xl font-bold text-textDark mb-2">
                  {dest.name}
                </h2>
                <p className="text-sm text-mutedText leading-relaxed mb-6">
                  {dest.description}
                </p>
                <div className="mt-auto">
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="inline-flex items-center justify-center gap-2 min-h-11 w-full bg-goldenYellow text-darkNavy px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-amber-400 transition-colors"
                  >
                    <span>Explore {dest.name} Guide & Darshan Timings</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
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
