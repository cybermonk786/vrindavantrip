"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Packages" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "About Us" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-borderLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Area */}
          <Link
            href="/"
            className="flex items-center gap-3 group min-h-12"
            aria-label={`${siteConfig.name} home`}
          >
            <Image
              src={siteConfig.logo}
              alt={`${siteConfig.name} official logo`}
              width={48}
              height={48}
              className="h-12 w-12 rounded-full object-cover"
              priority
            />
            <div>
              <span className="text-xl font-bold text-primaryNavy tracking-tight block">
                {siteConfig.name}
              </span>
              <span className="text-xs text-mutedText font-medium tracking-wide block">
                {siteConfig.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center min-h-11 px-1 text-sm font-semibold text-textDark hover:text-primaryNavy transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Side: Call Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="flex items-center gap-2 bg-primaryNavy text-white px-5 py-2.5 min-h-11 rounded-full text-sm font-medium hover:bg-darkNavy transition-all shadow-md"
              aria-label={`Call Vrindavan Trip at ${siteConfig.phone}`}
            >
              <Phone className="w-4 h-4 text-goldenYellow" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center min-w-11 min-h-11 p-2.5 rounded-lg text-textDark hover:bg-lightBlue focus:outline-none focus:ring-2 focus:ring-primaryNavy"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-white border-b border-borderLight px-4 pt-2 pb-6 space-y-1.5"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-11 px-3 py-2.5 rounded-md text-base font-medium text-textDark hover:bg-lightBlue"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="w-full min-h-12 flex items-center justify-center gap-2 bg-primaryNavy text-white px-4 py-3 rounded-xl text-sm font-medium"
              aria-label={`Call Vrindavan Trip at ${siteConfig.phone}`}
            >
              <Phone className="w-4 h-4 text-goldenYellow" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
