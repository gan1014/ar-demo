import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import { FramedEyebrow, RevealBlock } from "@/components/ui/EditorialReveal";

export function Footer() {
  return (
    <footer className="relative border-t border-[rgba(244,238,229,0.12)] bg-[#0C0908]/40 pt-16 sm:pt-20 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top CTA Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-[rgba(244,238,229,0.12)]">
          <div className="space-y-4">
            <RevealBlock>
              <FramedEyebrow>PALLIKARANAI · CHENNAI</FramedEyebrow>
            </RevealBlock>
            <RevealBlock delay={0.08}>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-[#F4EEE5]">
                Hungry tonight?{" "}
                <span className="italic text-[#E6A87C]">The handi is warm.</span>
              </h2>
            </RevealBlock>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={RESTAURANT.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F4EEE5] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] transition-colors hover:bg-[#E6A87C]"
            >
              Get Directions
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/order"
              className="inline-flex items-center rounded-full border border-[rgba(244,238,229,0.22)] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4EEE5] transition-colors hover:border-[#E6A87C] hover:text-[#E6A87C]"
            >
              Start Ordering
            </Link>
          </div>
        </div>

        {/* 4-Column Verified Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14 border-b border-[rgba(244,238,229,0.12)]">
          <div>
            <p className="micro-label text-[#9A8E82] mb-4">Address</p>
            <p className="text-sm leading-relaxed text-[#F4EEE5]/90">
              {RESTAURANT.location.addressLine1}
              <br />
              {RESTAURANT.location.addressLine2}
              <br />
              {RESTAURANT.location.city}, {RESTAURANT.location.state}{" "}
              {RESTAURANT.location.pincode}
            </p>
          </div>

          <div>
            <p className="micro-label text-[#9A8E82] mb-4">Hours</p>
            <p className="text-sm text-[#F4EEE5]/90">{RESTAURANT.hours.days}</p>
            <p className="font-serif text-xl italic text-[#E6A87C] mt-1">
              {RESTAURANT.hours.display}
            </p>
            <p className="text-xs text-[#9A8E82] mt-2">
              Dine-in &amp; late-night takeaway
            </p>
          </div>

          <div>
            <p className="micro-label text-[#9A8E82] mb-4">Contact</p>
            <a
              href={RESTAURANT.contact.phoneHref}
              className="block text-sm text-[#F4EEE5]/90 hover:text-[#E6A87C] transition-colors"
            >
              {RESTAURANT.contact.phoneDisplay}
            </a>
            <a
              href={`mailto:${RESTAURANT.contact.email}`}
              className="block text-sm text-[#9A8E82] hover:text-[#F4EEE5] transition-colors mt-1.5"
            >
              {RESTAURANT.contact.email}
            </a>
          </div>

          <div>
            <p className="micro-label text-[#9A8E82] mb-4">Explore</p>
            <ul className="space-y-2 text-sm text-[#F4EEE5]/85">
              <li>
                <Link href="/#story" className="hover:text-[#E6A87C] transition-colors">
                  Our Story &amp; Craft
                </Link>
              </li>
              <li>
                <Link href="/#menu" className="hover:text-[#E6A87C] transition-colors">
                  Full Menu (INR)
                </Link>
              </li>
              <li>
                <Link href="/#gallery" className="hover:text-[#E6A87C] transition-colors">
                  Gallery &amp; Atmosphere
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#E6A87C] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized Wordmark */}
        <div className="py-8 sm:py-12 select-none overflow-hidden">
          <p className="font-serif italic text-[clamp(4.5rem,17vw,14rem)] leading-[0.86] tracking-[-0.03em] text-[#F4EEE5]/95 text-center">
            {RESTAURANT.shortName}
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-6 border-t border-[rgba(244,238,229,0.1)] text-xs text-[#9A8E82]">
          <p>
            © 2026 {RESTAURANT.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>{RESTAURANT.pricingNote}</span>
            <Link href="/privacy" className="hover:text-[#F4EEE5] transition-colors">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
