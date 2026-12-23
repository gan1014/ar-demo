"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/restaurant";
import { FramedEyebrow, RevealBlock } from "@/components/ui/EditorialReveal";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative py-24 sm:py-32 border-b border-[rgba(244,238,229,0.12)] bg-[#0C0908]/20"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8 lg:px-12">
        <div className="space-y-4 mb-12">
          <RevealBlock>
            <FramedEyebrow>(GOOD TO KNOW) FREQUENTLY ASKED</FramedEyebrow>
          </RevealBlock>
          <RevealBlock delay={0.08}>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#F4EEE5]">
              Before you{" "}
              <span className="italic text-[#E6A87C]">step in.</span>
            </h2>
          </RevealBlock>
        </div>

        <div className="border-t border-[rgba(244,238,229,0.12)]">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="border-b border-[rgba(244,238,229,0.12)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left group min-h-[64px]"
                >
                  <span className="font-serif text-xl sm:text-2xl font-normal text-[#F4EEE5] group-hover:text-[#E6A87C] transition-colors">
                    {faq.question}
                  </span>
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(244,238,229,0.16)] text-[#E6A87C] transition-transform duration-300 ${
                      isOpen ? "rotate-45 border-[#E6A87C]" : ""
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-6 pr-12 text-sm leading-relaxed text-[#9A8E82]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
