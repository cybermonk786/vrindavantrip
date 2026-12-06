import React from "react";
import type { FAQItem } from "@/lib/constants";

interface FAQSectionProps {
  faqs: FAQItem[];
  title?: string;
  subtitle?: string;
}

export default function FAQSection({
  faqs,
  title = "Frequently Asked Questions",
  subtitle = "Essential answers for planning your Mathura and Vrindavan pilgrimage tour.",
}: FAQSectionProps) {
  return (
    <section className="py-16 bg-lightBlue/30 border-t border-borderLight">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold text-primaryNavy uppercase tracking-widest block mb-2">
            Pilgrim Helpdesk
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-textDark mb-3">
            {title}
          </h2>
          <p className="text-mutedText">{subtitle}</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group bg-white rounded-2xl border border-borderLight p-5 sm:p-6 shadow-sm"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-textDark text-base sm:text-lg min-h-11">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="text-primaryNavy text-xl font-bold shrink-0 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm sm:text-base text-mutedText leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
