import Image from "next/image";
import { HIGHLIGHTS } from "@/data/restaurant";
import { FramedEyebrow, RevealBlock } from "@/components/ui/EditorialReveal";

export function HighlightsSection() {
  return (
    <section className="relative py-24 sm:py-32 border-b border-[rgba(244,238,229,0.12)] bg-[#0C0908]/20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Arch Detail Photo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden arch-mask border border-[rgba(244,238,229,0.16)] bg-[#15100D]">
              <Image
                src="/images/craft-dum.jpg"
                alt="Slow-simmered copper deg biryani craft"
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0908]/65 via-transparent to-transparent" />
            </div>
          </div>

          {/* Right 2x2 Hairline Grid */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <RevealBlock>
                <FramedEyebrow>(06) IN NUMBERS &amp; CRAFT</FramedEyebrow>
              </RevealBlock>
              <RevealBlock delay={0.08}>
                <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#F4EEE5] leading-tight">
                  Built on patience,{" "}
                  <span className="italic text-[#E6A87C]">not shortcuts.</span>
                </h2>
              </RevealBlock>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[rgba(244,238,229,0.12)]">
              {HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item.id}
                  className="border-r border-b border-[rgba(244,238,229,0.12)] p-7 sm:p-8 space-y-3 hover:bg-[#15100D]/55 transition-colors"
                >
                  <RevealBlock delay={idx * 0.05}>
                    <p className="font-serif text-4xl sm:text-5xl italic text-[#E6A87C]">
                      {item.value}
                    </p>
                  </RevealBlock>
                  <RevealBlock delay={idx * 0.05 + 0.04}>
                    <p className="micro-label text-[#F4EEE5]">{item.label}</p>
                  </RevealBlock>
                  <RevealBlock delay={idx * 0.05 + 0.08}>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#9A8E82]">
                      {item.detail}
                    </p>
                  </RevealBlock>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
