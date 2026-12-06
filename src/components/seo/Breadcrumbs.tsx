import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "./JsonLd";
import { BreadcrumbItem, getBreadcrumbListSchema } from "@/lib/schema";

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  includeSchema?: boolean;
  className?: string;
}

export default function Breadcrumbs({
  items,
  includeSchema = true,
  className = "",
}: BreadcrumbsProps) {
  return (
    <>
      {includeSchema && <JsonLd data={getBreadcrumbListSchema(items)} />}
      <nav
        aria-label="Breadcrumb"
        className={`mb-6 text-sm text-mutedText ${className}`}
      >
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={item.href} className="inline-flex items-center gap-1.5">
                {index > 0 && (
                  <ChevronRight
                    className="w-4 h-4 text-mutedText/70 shrink-0"
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span
                    className="font-semibold text-primaryNavy"
                    aria-current="page"
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex items-center min-h-11 px-1 hover:text-primaryNavy transition-colors underline-offset-4 hover:underline"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
