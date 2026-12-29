"use client";

import { MapPin, Phone, Star } from "lucide-react";
import { PharmacyProfile } from "@/types/pharmacy";
import { Translations } from "@/data/translations";
import { ApothecaryEmblem } from "./Navbar";

interface TestimonialsAndFooterProps {
  profile: PharmacyProfile;
  displayName: string;
  t: Translations;
}

export function TestimonialsAndFooter({
  profile,
  displayName,
  t,
}: TestimonialsAndFooterProps) {
  const quickLinks = [
    { href: "#stock-directory", label: t.navStock },
    { href: "#services", label: t.navServices },
    { href: "#compliance", label: t.navCompliance },
    { href: "#visit-store", label: t.navVisit },
  ];

  const wordmark = displayName.replace(/\s+Pharmacy$/i, "").trim() || displayName;

  return (
    <>
      {/* Neighborhood Trust: Compact 3-Column Testimonials */}
      <section
        aria-labelledby="reviews-heading"
        className="no-print bg-white py-14 sm:py-18"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5B6665]">
                {t.reviewsEyebrow}
              </p>
              <h2
                id="reviews-heading"
                className="mt-2 font-serif text-3xl font-medium tracking-[-0.015em] text-[#0E3A3B]"
              >
                {t.reviewsTitle}
              </h2>
            </div>
            <p className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E5E7E3] bg-[#FAF9F6] px-3 py-1 font-mono text-xs font-medium text-[#3D4A49]">
              <Star className="h-3.5 w-3.5 fill-[#C86432] text-[#C86432]" />
              4.9 / 5 • Lucknow
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.reviews.map((review) => (
              <article
                key={review.name}
                className="flex flex-col justify-between rounded-xl border border-[#E5E7E3] bg-[#FAF9F6] p-5 sm:p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-0.5 text-[#C86432]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#33403F]">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="mt-5 border-t border-[#E5E7E3] pt-3.5">
                  <p className="font-serif text-base font-medium text-[#0E3A3B]">
                    {review.name}
                  </p>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#667372]">
                    {review.locality}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Charcoal / Botanical Teal 3-Column Footer */}
      <footer className="no-print bg-[#0B2A2B] text-[#D2DFDD]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {/* Col 1: Store Info */}
            <div>
              <div className="flex items-center gap-2.5">
                <ApothecaryEmblem className="h-8.5 w-8.5 shrink-0" inverted />
                <div className="leading-none">
                  <p className="font-serif text-xl font-medium text-white">
                    {wordmark}
                  </p>
                  <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#B8CECB]">
                    {t.wordmarkSub}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#B8CECB]">
                {t.footerBio}
              </p>
              <div className="mt-4 space-y-2 text-xs text-[#D2DFDD]">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E8C5B0]" />
                  <span>{profile.address}</span>
                </p>
                <p className="flex items-center gap-2 font-mono tabular-nums">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#E8C5B0]" />
                  <a
                    href={`tel:${profile.contactPhone.replace(/[^+\d]/g, "")}`}
                    className="hover:text-white"
                  >
                    {profile.contactPhone}
                  </a>
                </p>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div>
              <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#B8CECB]">
                {t.footerQuickLinks}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[#E3ECEA] transition hover:text-[#E8C5B0]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Legal & Licensing */}
            <div>
              <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#B8CECB]">
                {t.footerLegal}
              </h3>
              <div className="mt-4 rounded-xl border border-white/12 bg-white/5 p-4 font-mono text-[11px] leading-relaxed text-[#E3ECEA]">
                <p>20B: {profile.license20B}</p>
                <p>21B: {profile.license21B}</p>
                <p className="mt-1 text-[#E8C5B0]">
                  UPPC: {profile.pharmacistRegNo}
                </p>
                <p className="mt-1 text-[#B8CECB]">
                  {t.circularLabel}: {profile.circularRef}
                </p>
              </div>
            </div>
          </div>

          {/* Mandatory Compliance Declaration */}
          <div className="mt-10 border-t border-white/12 pt-6">
            <p className="text-xs font-semibold text-white">
              {t.complianceFooterNotice}
            </p>
            <p className="mt-1 text-[11px] text-[#B8CECB]">
              {t.complianceFooterSub}
            </p>
            <p className="mt-4 font-mono text-[10.5px] text-[#8DA8A4]">
              © 2026 {displayName} • Demo Transparency Showcase
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
