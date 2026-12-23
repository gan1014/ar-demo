"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CheckCircle2, Clock, MapPin, Phone } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";

gsap.registerPlugin(ScrollTrigger);

function FramedEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative inline-flex items-center border border-[rgba(244,238,229,0.2)] bg-[#15100D]/80 px-4 py-1.5">
      <span
        aria-hidden="true"
        className="absolute -top-[2.5px] -left-[2.5px] h-1 w-1 rounded-full bg-[#E6A87C]"
      />
      <span
        aria-hidden="true"
        className="absolute -top-[2.5px] -right-[2.5px] h-1 w-1 rounded-full bg-[#E6A87C]"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-[2.5px] -left-[2.5px] h-1 w-1 rounded-full bg-[#E6A87C]"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-[2.5px] -right-[2.5px] h-1 w-1 rounded-full bg-[#E6A87C]"
      />
      <span className="micro-label text-[#E6A87C]">{children}</span>
    </div>
  );
}

export function VisitAndSignup() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
        defaults: { ease: "power3.out" },
      });

      tl.fromTo(
        ".visit-line-reveal",
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.72, stagger: 0.09 }
      )
        .fromTo(
          ".visit-info-row",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
          "-=0.45"
        )
        .fromTo(
          ".visit-form-card",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          "-=0.5"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.message || "Please enter a valid email address to subscribe."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "You're on the list for seasonal feasts and late-night specials."
      );
      setEmail("");
      setName("");
    } catch {
      setStatus("error");
      setFeedback("Unable to connect right now. Please try again shortly.");
    }
  };

  return (
    <section
      id="visit"
      ref={sectionRef}
      className="relative pt-8 pb-24 sm:pt-12 sm:pb-32 border-b border-[rgba(244,238,229,0.12)] bg-[#0C0908]/20 editorial-grid-lines"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Verified Location, Hours & Contact */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-5">
              <div className="overflow-hidden">
                <div className="visit-line-reveal">
                  <FramedEyebrow>(VISIT) PALLIKARANAI, CHENNAI</FramedEyebrow>
                </div>
              </div>

              <h2 className="font-serif text-[clamp(2.4rem,4.6vw,4.1rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#F4EEE5]">
                <span className="block overflow-hidden">
                  <span className="visit-line-reveal block">Find us on</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="visit-line-reveal block italic text-[#E6A87C]">
                    Velachery Main Road.
                  </span>
                </span>
              </h2>
            </div>

            <div className="divide-y divide-[rgba(244,238,229,0.12)] border-t border-b border-[rgba(244,238,229,0.12)]">
              <div className="visit-info-row py-6 flex items-start gap-4">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[rgba(230,168,124,0.35)] bg-[#15100D] text-[#E6A87C]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="micro-label text-[#9A8E82] mb-1.5">Address</p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#F4EEE5]">
                    {RESTAURANT.location.addressLine1}
                    <br />
                    {RESTAURANT.location.addressLine2}
                    <br />
                    {RESTAURANT.location.city}, {RESTAURANT.location.state}{" "}
                    {RESTAURANT.location.pincode}
                  </p>
                </div>
              </div>

              <div className="visit-info-row py-6 flex items-start gap-4">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[rgba(230,168,124,0.35)] bg-[#15100D] text-[#E6A87C]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="micro-label text-[#9A8E82] mb-1.5">
                    Opening Hours
                  </p>
                  <p className="text-sm sm:text-base text-[#F4EEE5]">
                    {RESTAURANT.hours.days} ·{" "}
                    <span className="font-serif text-xl italic text-[#E6A87C]">
                      {RESTAURANT.hours.display}
                    </span>
                  </p>
                  <p className="text-xs leading-relaxed text-[#9A8E82] mt-1">
                    {RESTAURANT.hours.note}
                  </p>
                </div>
              </div>

              <div className="visit-info-row py-6 flex items-start gap-4">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[rgba(230,168,124,0.35)] bg-[#15100D] text-[#E6A87C]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="micro-label text-[#9A8E82] mb-1.5">
                    Table &amp; Takeaway Desk
                  </p>
                  <a
                    href={RESTAURANT.contact.phoneHref}
                    className="font-serif text-2xl text-[#F4EEE5] hover:text-[#E6A87C] transition-colors"
                  >
                    {RESTAURANT.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="visit-info-row pt-1">
              <a
                href={RESTAURANT.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#F4EEE5] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] transition-colors hover:bg-[#E6A87C]"
              >
                Open in Google Maps
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Editorial Newsletter Signup Panel */}
          <div
            id="contact"
            className="visit-form-card lg:col-span-6 relative border border-[rgba(244,238,229,0.16)] bg-[#15100D]/90 p-7 sm:p-11 space-y-7"
          >
            {/* Subtle Architectural Corner Dots on Form Card */}
            <span
              aria-hidden="true"
              className="absolute -top-[3px] -left-[3px] h-1.5 w-1.5 rounded-full bg-[#E6A87C]"
            />
            <span
              aria-hidden="true"
              className="absolute -top-[3px] -right-[3px] h-1.5 w-1.5 rounded-full bg-[#E6A87C]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5 rounded-full bg-[#E6A87C]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 rounded-full bg-[#E6A87C]"
            />

            <div className="space-y-4">
              <FramedEyebrow>FAMILY FEASTS &amp; UPDATES</FramedEyebrow>
              <h3 className="font-serif text-3xl sm:text-5xl font-normal text-[#F4EEE5] leading-tight">
                Join our{" "}
                <span className="italic text-[#E6A87C]">table list.</span>
              </h3>
              <p className="text-sm leading-relaxed text-[#9A8E82]">
                Receive occasional notes on weekend Mutton Handi batches,
                Ramzan &amp; festive buckets, and seasonal Pallikaranai kitchen
                specials. No spam, ever.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="signup-name"
                  className="micro-label text-[#9A8E82] block mb-2"
                >
                  First Name (Optional)
                </label>
                <input
                  id="signup-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full border border-[rgba(244,238,229,0.16)] bg-[#0C0908] px-4 py-3.5 text-sm text-[#F4EEE5] placeholder:text-[#9A8E82]/60 transition-colors focus:border-[#E6A87C] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="signup-email"
                  className="micro-label text-[#9A8E82] block mb-2"
                >
                  Email Address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-[rgba(244,238,229,0.16)] bg-[#0C0908] px-4 py-3.5 text-sm text-[#F4EEE5] placeholder:text-[#9A8E82]/60 transition-colors focus:border-[#E6A87C] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full rounded-full bg-[#F4EEE5] py-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] transition-colors hover:bg-[#E6A87C] disabled:opacity-60 cursor-pointer"
              >
                {status === "submitting" ? "Joining..." : "Notify Me"}
              </button>

              {feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 pt-1 text-xs ${
                    status === "success" ? "text-[#E6A87C]" : "text-red-400"
                  }`}
                >
                  {status === "success" && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}
            </form>

            <p className="text-[11px] text-[#9A8E82] border-t border-[rgba(244,238,229,0.1)] pt-5">
              By signing up you agree to our{" "}
              <Link
                href="/privacy"
                className="underline decoration-[rgba(244,238,229,0.3)] hover:text-[#E6A87C] transition-colors"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
