import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { packagesData } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-darkNavy text-white pt-16 pb-8 border-t border-primaryNavy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          {/* Column 1: Branding */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 min-h-12">
              <Image
                src={siteConfig.logo}
                alt={`${siteConfig.name} official logo`}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover bg-white"
              />
              <div>
                <span className="text-xl font-bold tracking-tight block">
                  {siteConfig.name}
                </span>
                <span className="text-xs text-goldenYellow font-medium tracking-wide block">
                  {siteConfig.tagline}
                </span>
              </div>
            </Link>
            <p className="text-sm text-gray-300 leading-relaxed">
              Spiritual Journeys | Safe Travels | Lasting Memories
            </p>

            {/* Social Links with >= 44x44px accessible tap targets */}
            <div className="flex items-center gap-3 pt-2">
              {siteConfig.socials.instagram && (
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-goldenYellow hover:text-darkNavy transition-colors"
                  aria-label="Follow Vrindavan Trip on Instagram"
                >
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              )}
              {siteConfig.socials.whatsapp && (
                <a
                  href={siteConfig.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-goldenYellow hover:text-darkNavy transition-colors"
                  aria-label="Chat with Vrindavan Trip on WhatsApp"
                >
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h2 className="text-sm font-semibold text-goldenYellow uppercase tracking-wider mb-3">
              Quick Links
            </h2>
            <ul className="space-y-1 text-sm">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center min-h-11 text-gray-300 hover:text-goldenYellow transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/packages"
                  className="inline-flex items-center min-h-11 text-gray-300 hover:text-goldenYellow transition-colors"
                >
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations"
                  className="inline-flex items-center min-h-11 text-gray-300 hover:text-goldenYellow transition-colors"
                >
                  Braj Destinations
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="inline-flex items-center min-h-11 text-gray-300 hover:text-goldenYellow transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="inline-flex items-center min-h-11 text-gray-300 hover:text-goldenYellow transition-colors"
                >
                  Spiritual Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="inline-flex items-center min-h-11 text-gray-300 hover:text-goldenYellow transition-colors"
                >
                  Travel Guides & Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center min-h-11 text-gray-300 hover:text-goldenYellow transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Packages */}
          <div>
            <h2 className="text-sm font-semibold text-goldenYellow uppercase tracking-wider mb-3">
              Our Packages
            </h2>
            <ul className="space-y-1 text-sm">
              {packagesData.map((pkg) => (
                <li key={pkg.id}>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="inline-flex items-center min-h-11 text-gray-300 hover:text-goldenYellow transition-colors"
                  >
                    {pkg.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/packages"
                  className="inline-flex items-center min-h-11 text-gray-300 hover:text-goldenYellow transition-colors"
                >
                  All Mathura & Vrindavan Tours
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h2 className="text-sm font-semibold text-goldenYellow uppercase tracking-wider mb-3">
              Contact Us
            </h2>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-3">
                <Phone
                  className="w-4 h-4 text-goldenYellow shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="inline-flex items-center min-h-11 text-gray-300 hover:text-goldenYellow transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="w-4 h-4 text-goldenYellow shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center min-h-11 text-gray-300 hover:text-goldenYellow transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3 pt-2">
                <MapPin
                  className="w-4 h-4 text-goldenYellow shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span className="text-gray-300">{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>
            © {currentYear} {siteConfig.name}. All Rights Reserved.
          </p>
          <p>
            Made by{" "}
            <a
              href="https://linkedin.com/in/vivek-dusad"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vivek Dusad's LinkedIn profile (opens in a new tab)"
              className="inline-flex items-center min-h-11 font-medium text-neutral-200 underline decoration-neutral-600 underline-offset-4 transition-colors hover:text-goldenYellow hover:decoration-goldenYellow"
            >
              Vivek-Dusad (SDE2)
            </a>
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/terms"
              className="inline-flex items-center min-h-11 hover:text-goldenYellow transition-colors"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/privacy"
              className="inline-flex items-center min-h-11 hover:text-goldenYellow transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
