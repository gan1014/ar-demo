"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock, MapPin, Phone } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";

export function VisitAndSignup() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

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
      className="relative py-24 sm:py-32 border-b border-[rgba(244,238,229,0.12)] bg-[#0C0908] editorial-grid-lines"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Verified Location & Hours */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="micro-label text-[#E6A87C]">(VISIT)</span>
                <span className="micro-label text-[#9A8E82]">
                  PALLIKARANAI, CHENNAI
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#F4EEE5] leading-tight">
                Find us on{" "}
                <span className="italic text-[#E6A87C]">
                  Velachery Main Road.
                </span>
              </h2>
            </div>

            <div className="space-y-6 border-t border-[rgba(244,238,229,0.12)] pt-7">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[#E6A87C] shrink-0 mt-0.5" />
                <div>
                  <p className="micro-label text-[#9A8E82] mb-1">Address</p>
                  <p className="text-base text-[#F4EEE5]">
                    {RESTAURANT.location.addressLine1}
                    <br />
                    {RESTAURANT.location.addressLine2}
                    <br />
                    {RESTAURANT.location.city}, {RESTAURANT.location.state}{" "}
                    {RESTAURANT.location.pincode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 text-[#E6A87C] shrink-0 mt-0.5" />
                <div>
                  <p className="micro-label text-[#9A8E82] mb-1">
                    Opening Hours
                  </p>
                  <p className="text-base text-[#F4EEE5]">
                    {RESTAURANT.hours.days} ·{" "}
                    <span className="italic font-serif text-xl text-[#E6A87C]">
                      {RESTAURANT.hours.display}
                    </span>
                  </p>
                  <p className="text-xs text-[#9A8E82] mt-1">
                    {RESTAURANT.hours.note}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-[#E6A87C] shrink-0 mt-0.5" />
                <div>
                  <p className="micro-label text-[#9A8E82] mb-1">
                    Table &amp; Takeaway Desk
                  </p>
                  <a
                    href={RESTAURANT.contact.phoneHref}
                    className="text-base text-[#F4EEE5] hover:text-[#E6A87C] transition-colors"
                  >
                    {RESTAURANT.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-2">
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

          {/* Right: Elevated Email Signup Panel */}
          <div
            id="contact"
            className="lg:col-span-6 border border-[rgba(244,238,229,0.14)] bg-[#15100D] p-7 sm:p-11 space-y-7"
          >
            <div className="space-y-3">
              <span className="micro-label text-[#E6A87C]">
                FAMILY FEASTS &amp; UPDATES
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#F4EEE5]">
                Join our{" "}
                <span className="italic text-[#E6A87C]">table list.</span>
              </h3>
              <p className="text-sm leading-relaxed text-[#9A8E82]">
                Receive occasional notes on weekend Mutton Handi batches,
                Ramzan &amp; festive buckets, and seasonal Pallikaranai kitchen
                specials. No spam, ever.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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
                  className="w-full border border-[rgba(244,238,229,0.16)] bg-[#0C0908] px-4 py-3 text-sm text-[#F4EEE5] placeholder:text-[#9A8E82]/60 focus:border-[#E6A87C] focus:outline-none"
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
                  className="w-full border border-[rgba(244,238,229,0.16)] bg-[#0C0908] px-4 py-3 text-sm text-[#F4EEE5] placeholder:text-[#9A8E82]/60 focus:border-[#E6A87C] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full rounded-full bg-[#F4EEE5] py-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] transition-colors hover:bg-[#E6A87C] disabled:opacity-60"
              >
                {status === "submitting" ? "Joining..." : "Notify Me"}
              </button>

              {feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 pt-2 text-xs ${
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

            <p className="text-[11px] text-[#9A8E82]">
              By signing up you agree to our{" "}
              <Link
                href="/privacy"
                className="underline decoration-[rgba(244,238,229,0.3)] hover:text-[#F4EEE5]"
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
