import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Car, ArrowRight } from "lucide-react";
import { TourPackage } from "@/lib/constants";

interface PackageCardProps {
  pkg: TourPackage;
}

export default function PackageCard({ pkg }: PackageCardProps) {
  return (
    <article className="bg-white rounded-2xl border border-borderLight overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
      {/* Image Container */}
      <div className="relative h-52 w-full overflow-hidden bg-gray-100">
        <Image
          src={pkg.image}
          alt={pkg.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-primaryNavy text-white text-xs font-semibold px-3 py-1 rounded-full">
          {pkg.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col grow">
        <Link href={`/packages/${pkg.slug}`} className="block mb-3">
          <h3 className="text-lg font-bold text-textDark hover:text-primaryNavy transition-colors line-clamp-2">
            {pkg.title}
          </h3>
        </Link>

        <div className="space-y-2 mb-6 text-sm text-mutedText">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-goldenYellow shrink-0" aria-hidden="true" />
            <span>{pkg.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Car className="w-4 h-4 text-goldenYellow shrink-0" aria-hidden="true" />
            <span>{pkg.vehicle}</span>
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-borderLight space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-mutedText">Starting from</span>
            <span className="text-lg font-extrabold text-primaryNavy">{pkg.price}</span>
          </div>

          <Link
            href={`/packages/${pkg.slug}`}
            className="w-full min-h-11 inline-flex items-center justify-center gap-2 bg-goldenYellow text-darkNavy px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-amber-400 transition-colors text-center"
          >
            <span>Explore {pkg.shortTitle}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
