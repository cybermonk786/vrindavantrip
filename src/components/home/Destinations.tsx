import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { destinationsData } from "@/lib/constants";

export default function Destinations() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold text-primaryNavy uppercase tracking-widest block mb-2">
              — Top Destinations
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-textDark">
              Top Destinations in Mathura & Vrindavan
            </h2>
            <p className="text-mutedText mt-2">
              Explore the most sacred temples, ghats, and pilgrimage landmarks across Braj Bhoomi
            </p>
          </div>
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 min-h-11 bg-white border border-borderLight text-primaryNavy px-5 py-2.5 rounded-full text-sm font-bold hover:bg-primaryNavy hover:text-white transition-all shadow-sm"
          >
            <span>Explore All Mathura & Vrindavan Destinations</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {destinationsData.map((dest) => (
            <Link
              key={dest.id}
              href={`/destinations/${dest.slug}`}
              className="group bg-white rounded-2xl border border-borderLight overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="relative h-36 w-full overflow-hidden bg-gray-100">
                <Image
                  src={dest.image}
                  alt={dest.imageAlt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 text-center grow flex items-center justify-center min-h-14">
                <h3 className="text-sm font-bold text-textDark group-hover:text-primaryNavy transition-colors">
                  {dest.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
