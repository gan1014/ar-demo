import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RESTAURANT } from "@/data/restaurant";

export const metadata: Metadata = {
  title: `Privacy Policy — ${RESTAURANT.name}`,
  description: `Privacy Policy for ${RESTAURANT.name} in Pallikaranai, Chennai.`,
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0C0908]/45 text-[#F4EEE5] flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-[820px] px-5 sm:px-8 pt-32 pb-24 space-y-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 micro-label text-[#E6A87C] hover:text-[#F4EEE5] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to AR Minar
        </Link>

        <div className="space-y-4 border-b border-[rgba(244,238,229,0.12)] pb-8">
          <span className="micro-label text-[#9A8E82]">LEGAL &amp; PRIVACY</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#F4EEE5]">
            Privacy <span className="italic text-[#E6A87C]">Policy</span>
          </h1>
          <p className="text-sm text-[#9A8E82]">
            {RESTAURANT.name} · {RESTAURANT.location.neighborhood},{" "}
            {RESTAURANT.location.city}
          </p>
        </div>

        <div className="space-y-8 text-sm leading-relaxed text-[#F4EEE5]/85">
          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#F4EEE5]">
              1. Information We Collect
            </h2>
            <p className="text-[#9A8E82]">
              This website does not require user accounts, login credentials, or
              online payment details. When you voluntarily submit your email
              address (and optional first name) in our table updates form, we
              collect only those details to share occasional kitchen updates,
              festive menu announcements, and Pallikaranai specials.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#F4EEE5]">
              2. How Your Details Are Used
            </h2>
            <p className="text-[#9A8E82]">
              We never sell, rent, or trade your email address with third-party
              marketers. Your details are used solely to communicate AR Minar
              Family Restaurant updates.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#F4EEE5]">
              3. Session Storage &amp; Preferences
            </h2>
            <p className="text-[#9A8E82]">
              We use a lightweight browser session flag so our opening animation
              does not replay repeatedly as you navigate between pages during the
              same visit. No cross-site tracking cookies are placed.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#F4EEE5]">
              4. Contact &amp; Removal Requests
            </h2>
            <p className="text-[#9A8E82]">
              To update or remove your email from our list, please write to{" "}
              <a
                href={`mailto:${RESTAURANT.contact.email}`}
                className="text-[#E6A87C] underline"
              >
                {RESTAURANT.contact.email}
              </a>{" "}
              or speak with our counter team at {RESTAURANT.location.addressLine1}
              , {RESTAURANT.location.neighborhood}, {RESTAURANT.location.city}.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
