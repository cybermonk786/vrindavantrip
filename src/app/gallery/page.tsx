import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { destinationsData } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Vrindavan & Mathura Spiritual Photo Gallery",
  description:
    "Browse sacred photos of Prem Mandir, Banke Bihari Temple, Yamuna Ghat, Govardhan Parvat, Barsana and Nandgaon across divine Braj pilgrimage sites.",
  path: "/gallery",
  keywords: [
    "Vrindavan temples photo gallery",
    "Mathura Yamuna Ghat photos",
    "Prem Mandir night lighting",
    "Braj Bhoomi gallery",
  ],
});

export default function GalleryPage() {
  return (
    <div className="py-12 bg-lightBlue/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Spiritual Gallery", href: "/gallery" },
          ]}
        />

        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold text-primaryNavy uppercase tracking-widest block mb-2">
            Visual Memories
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-textDark mb-3">
            Mathura & Vrindavan Spiritual Photo Gallery
          </h1>
          <p className="text-mutedText">
            Glimpses of sacred temples, ghats, and divine shrines across Braj Bhoomi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinationsData.map((dest) => (
            <Link
              key={dest.id}
              href={`/destinations/${dest.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-borderLight shadow-sm hover:shadow-lg transition-all flex flex-col"
            >
              <div className="relative h-64 w-full bg-gray-100">
                <Image
                  src={dest.image}
                  alt={dest.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h2 className="font-bold text-textDark text-lg group-hover:text-primaryNavy transition-colors">
                  {dest.name}
                </h2>
                <p className="text-sm text-mutedText mt-1">{dest.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
