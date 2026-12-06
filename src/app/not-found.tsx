import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="py-24 px-4 bg-lightBlue/30 min-h-[70vh] flex items-center justify-center">
      <div className="max-w-xl mx-auto text-center space-y-6 bg-white p-8 sm:p-12 rounded-3xl border border-borderLight shadow-sm">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-primaryNavy bg-lightBlue px-3 py-1 rounded-full">
          404 — Page Not Found
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-textDark">
          We Could Not Find That Page
        </h1>
        <p className="text-mutedText text-sm sm:text-base leading-relaxed">
          The requested pilgrimage package or destination guide may have moved.
          Use the links below to explore our Mathura & Vrindavan tours.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 min-h-11 bg-goldenYellow text-darkNavy px-6 py-3 rounded-full text-sm font-bold hover:bg-amber-400 transition-colors"
          >
            <span>Explore Mathura & Vrindavan Tour Packages</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center min-h-11 bg-primaryNavy text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-darkNavy transition-colors"
          >
            <span>Return to Vrindavan Trip Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
