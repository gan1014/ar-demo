import Image from "next/image";
import { FramedEyebrow, RevealBlock } from "@/components/ui/EditorialReveal";

const MARQUEE_PHRASE =
  "WOOD-FIRED DUM BIRYANI · CHARCOAL GRILLS · PALLIKARANAI · OPEN TILL 1 AM · ";

export function CenterpieceMarquee() {
  return (
    <section
      aria-label="Signature Dum Biryani Showcase"
      className="relative py-28 sm:py-36 border-b border-[rgba(244,238,229,0.12)] bg-[#0C0908]/20 overflow-hidden"
    >
      {/* Outlined Scrolling Marquee Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center select-none overflow-hidden"
      >
        <div className="flex whitespace-nowrap animate-marquee-slow">
          <span className="font-serif italic text-[clamp(4rem,10vw,8.5rem)] leading-none outline-marquee-text pr-8">
            {MARQUEE_PHRASE}
          </span>
          <span className="font-serif italic text-[clamp(4rem,10vw,8.5rem)] leading-none outline-marquee-text pr-8">
            {MARQUEE_PHRASE}
          </span>
        </div>
      </div>

      {/* Warm Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] w-[360px] sm:h-[460px] sm:w-[460px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(120, 68, 36, 0.28) 0%, rgba(12, 9, 8, 0) 70%)",
        }}
      />

      {/* Centered Floating Platter */}
      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-5 text-center">
        <div className="relative h-64 w-64 sm:h-80 sm:w-80 overflow-hidden rounded-full border border-[rgba(244,238,229,0.2)] bg-[#15100D] shadow-2xl">
          <Image
            src="/images/dish-biryani.jpg"
            alt="AR Minar Signature Mutton Dum Biryani"
            fill
            sizes="(max-width: 640px) 256px, 320px"
            className="object-cover"
          />
        </div>
        <RevealBlock className="mt-8">
          <FramedEyebrow>FRESH HANDI BATCHES · ALL DAY</FramedEyebrow>
        </RevealBlock>
        <RevealBlock delay={0.08}>
          <p className="font-serif text-2xl sm:text-3xl italic text-[#F4EEE5] mt-4">
            Sealed with dough, unsealed at your table.
          </p>
        </RevealBlock>
      </div>
    </section>
  );
}
