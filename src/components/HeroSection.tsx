"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  MessageCircle,
  Phone,
  Search,
} from "lucide-react";
import { PharmacyProfile } from "@/types/pharmacy";
import { Translations } from "@/data/translations";

const HERO_PHARMACY_PHOTO =
  "https://images.unsplash.com/photo-1642055514517-7b52288890ec?auto=format&fit=crop&w=1400&q=85";

interface HeroSectionProps {
  displayName: string;
  profile: PharmacyProfile;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  t: Translations;
}

export function HeroSection({
  displayName,
  profile,
  searchQuery,
  onSearchQueryChange,
  t,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const [pharmacistImgError, setPharmacistImgError] = useState(false);

  const cleanPhone = profile.contactPhone.replace(/[^+\d]/g, "");
  const waPhone = cleanPhone.replace(/^\+/, "");
  const waText = encodeURIComponent(
    `Hello ${displayName}, I would like to inquire about current medicine stock availability.`
  );

  const cityDisplay = profile.city.trim() || "Hazratganj, Lucknow";

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = document.getElementById("stock-directory");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="border-b border-[#E5E7E3] bg-[#FAF9F6] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (60% -> col-span-7) */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0E3A3B]/80">
              {t.heroEyebrow}
            </p>

            <h1 className="mt-4 font-serif text-[2.25rem] font-medium leading-[1.08] tracking-[-0.02em] text-[#0E3A3B] sm:text-5xl lg:text-[3.45rem]">
              {t.heroHeadline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#465352] sm:text-[17px]">
              {t.heroSubcopy(cityDisplay)}
            </p>

            {/* Embedded Hero Quick-Search Bar */}
            <form
              onSubmit={handleQuickSearchSubmit}
              className="mt-7 flex max-w-xl flex-col gap-2 rounded-xl border border-[#D8DCD6] bg-white p-1.5 shadow-[0_2px_10px_rgba(14,58,59,0.05)] focus-within:border-[#0E3A3B] sm:flex-row sm:items-center"
            >
              <div className="relative flex flex-1 items-center">
                <Search className="pointer-events-none ml-3 h-4 w-4 shrink-0 text-[#667372]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchQueryChange(e.target.value)}
                  placeholder={t.heroSearchPlaceholder}
                  aria-label={t.heroSearchPlaceholder}
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-[#172121] placeholder:text-[#7E8987] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#0E3A3B] px-4 py-2.5 text-xs font-semibold text-[#FAF9F6] transition hover:bg-[#0B2A2B]"
              >
                {t.heroSearchBtn}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>

            {/* Dual Actions */}
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
              <a
                href={`https://wa.me/${waPhone}?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C86432] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B05325] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                {t.heroPrimaryCta}
              </a>

              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#CFD4CE] bg-white px-5 py-3 text-sm font-semibold text-[#0E3A3B] transition hover:border-[#0E3A3B]/45 hover:bg-[#F4F3EE]"
              >
                <Phone className="h-4 w-4 text-[#0E3A3B]" />
                <span>
                  {t.heroSecondaryCtaPrefix}:{" "}
                  <span className="font-mono text-[13px] tabular-nums">
                    {profile.contactPhone}
                  </span>
                </span>
              </a>
            </div>
          </div>

          {/* Right Column (40% -> col-span-5): Framed Editorial Pharmacy Photo + Single Understated Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#D8DCD6] bg-[#0E3A3B] p-2 shadow-[0_14px_38px_rgba(14,58,59,0.10)]">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl bg-[#0E3A3B]">
                {!imageError ? (
                  <Image
                    src={HERO_PHARMACY_PHOTO}
                    alt={`${displayName} apothecary counter and shelves`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover"
                    priority
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="ledger-grid flex h-full w-full flex-col items-center justify-center bg-[#0E3A3B] p-8 text-center text-[#FAF9F6]">
                    <p className="font-serif text-2xl font-medium">
                      {displayName}
                    </p>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C9D8D6]">
                      {cityDisplay} • Form 20B & 21B
                    </p>
                  </div>
                )}

                {/* Subtle editorial vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2A2B]/65 via-transparent to-transparent" />

                {/* Single understated floating card at bottom-left */}
                <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-[#E5E7E3] bg-[#FFFFFF]/96 px-3.5 py-2.5 shadow-sm backdrop-blur-sm sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-[calc(100%-2rem)]">
                  <div className="flex items-center gap-2.5">
                    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#E5E7E3] bg-[#0E3A3B]">
                      {!pharmacistImgError ? (
                        <Image
                          src="/pharmacist-portrait.jpg"
                          alt={`${profile.pharmacistName}, ${profile.pharmacistQualification}`}
                          fill
                          sizes="36px"
                          className="object-cover object-top"
                          onError={() => setPharmacistImgError(true)}
                        />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center font-mono text-[11px] font-semibold text-[#FAF9F6]">
                          {profile.pharmacistName
                            .split(/\s+/)
                            .slice(0, 2)
                            .map((s) => s[0])
                            .join("")
                            .toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 leading-snug">
                      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#5B6665]">
                        {t.heroPharmacistLabel}
                      </p>
                      <p className="truncate text-xs font-semibold text-[#0E3A3B]">
                        {profile.pharmacistName},{" "}
                        {profile.pharmacistQualification}{" "}
                        <span className="inline-flex items-center gap-0.5 text-[#2E7D5B]">
                          • <BadgeCheck className="inline h-3.5 w-3.5" />{" "}
                          {t.heroPharmacistVerified}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
