"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  Check,
  Copy,
  FileText,
  MapPin,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { PharmacyProfile } from "@/types/pharmacy";
import { Translations } from "@/data/translations";

interface ComplianceSectionProps {
  profile: PharmacyProfile;
  t: Translations;
}

export function ComplianceSection({ profile, t }: ComplianceSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [portraitError, setPortraitError] = useState(false);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section
      id="compliance"
      aria-labelledby="compliance-heading"
      className="relative scroll-mt-17 bg-[#0E3A3B] py-16 text-[#FAF9F6] sm:py-20"
    >
      <div className="ledger-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#B8CECB]">
              {t.complianceEyebrow}
            </p>
            <h2
              id="compliance-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-[-0.015em] text-white sm:text-[2.35rem]"
            >
              {t.complianceTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#D2DFDD]">
              {t.complianceSubtitle}
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2">
            <ShieldCheck className="h-4.5 w-4.5 text-[#E8C5B0]" />
            <div className="leading-tight">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#B8CECB]">
                {t.circularLabel}
              </p>
              <p className="font-mono text-xs font-semibold tabular-nums text-white">
                {profile.circularRef}
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Authoritative White/Ivory Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Drug License Credentials */}
          <div className="rounded-2xl border border-[#E5E7E3] bg-[#FAF9F6] p-6 text-[#172121] sm:p-7 lg:col-span-7">
            <div className="flex items-start justify-between gap-3 border-b border-[#E5E7E3] pb-4">
              <div>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#5B6665]">
                  UP FSDA • {t.circularLabel} {profile.circularRef}
                </p>
                <h3 className="mt-1 flex items-center gap-2 font-serif text-xl font-medium text-[#0E3A3B]">
                  <FileText className="h-4.5 w-4.5 text-[#0E3A3B]" />
                  {t.drugLicenseHeading}
                </h3>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#CBE0D6] bg-[#F1F8F4] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#1E5B43]">
                <BadgeCheck className="h-3.5 w-3.5" />
                Verified
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E5E7E3] bg-white px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#667372]">
                  {t.licenseForm20B}
                </p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[13px] font-semibold tabular-nums text-[#0E3A3B]">
                    {profile.license20B}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.license20B, "20B")}
                    className="no-print shrink-0 rounded p-1 text-[#667372] transition hover:bg-[#FAF9F6] hover:text-[#0E3A3B]"
                    title="Copy Form 20B"
                  >
                    {copiedKey === "20B" ? (
                      <Check className="h-3.5 w-3.5 text-[#2E7D5B]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-[#E5E7E3] bg-white px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#667372]">
                  {t.licenseForm21B}
                </p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[13px] font-semibold tabular-nums text-[#0E3A3B]">
                    {profile.license21B}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.license21B, "21B")}
                    className="no-print shrink-0 rounded p-1 text-[#667372] transition hover:bg-[#FAF9F6] hover:text-[#0E3A3B]"
                    title="Copy Form 21B"
                  >
                    {copiedKey === "21B" ? (
                      <Check className="h-3.5 w-3.5 text-[#2E7D5B]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
              <div className="sm:col-span-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#667372]">
                  {t.licenseHolderLabel}
                </p>
                <p className="mt-0.5 font-semibold text-[#172121]">
                  {profile.licenseHolder}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#667372]">
                  {t.validUptoLabel}
                </p>
                <p className="mt-0.5 font-mono text-[13px] font-semibold tabular-nums text-[#1E5B43]">
                  {profile.validUpto}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#E5E7E3] bg-white px-3.5 py-2.5 text-xs text-[#465352]">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0E3A3B]" />
              <span className="leading-snug">{profile.address}</span>
            </div>
          </div>

          {/* Right: Appointed Registered Pharmacist */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E5E7E3] bg-white p-6 text-[#172121] sm:p-7 lg:col-span-5">
            <div>
              <div className="border-b border-[#E5E7E3] pb-4">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#5B6665]">
                  UP Pharmacy Council Record
                </p>
                <h3 className="mt-1 flex items-center gap-2 font-serif text-xl font-medium text-[#0E3A3B]">
                  <UserCheck className="h-4.5 w-4.5 text-[#0E3A3B]" />
                  {t.pharmacistHeading}
                </h3>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <div className="relative h-22 w-22 shrink-0 overflow-hidden rounded-xl border border-[#D8DCD6] bg-[#0E3A3B] sm:h-24 sm:w-24">
                  {!portraitError ? (
                    <Image
                      src="/pharmacist-portrait.jpg"
                      alt={`${profile.pharmacistName}, ${profile.pharmacistQualification}`}
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                      onError={() => setPortraitError(true)}
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center font-serif text-2xl font-medium text-[#FAF9F6]">
                      {profile.pharmacistName
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((s) => s[0])
                        .join("")
                        .toUpperCase()}
                    </span>
                  )}
                </div>

                <div className="min-w-0">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      profile.pharmacistActive
                        ? "border-[#CBE0D6] bg-[#F1F8F4] text-[#1E5B43]"
                        : "border-[#E5E7E3] bg-[#FAF9F6] text-[#5B6665]"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        profile.pharmacistActive
                          ? "bg-[#2E7D5B]"
                          : "bg-[#8E9694]"
                      }`}
                    />
                    {profile.pharmacistActive
                      ? t.activeStatus
                      : t.inactiveStatus}
                  </span>

                  <p className="mt-2 font-serif text-2xl font-medium leading-tight text-[#0E3A3B]">
                    {profile.pharmacistName}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#5B6665]">
                    {profile.pharmacistQualification}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-[#E5E7E3] bg-[#FAF9F6] px-4 py-3">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#667372]">
                  {t.uppcRegLabel}
                </p>
                <p className="mt-0.5 truncate font-mono text-sm font-semibold tabular-nums text-[#0E3A3B]">
                  {profile.pharmacistRegNo}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profile.pharmacistRegNo, "UPPC")}
                className="no-print shrink-0 rounded-lg border border-[#E5E7E3] bg-white p-1.5 text-[#5B6665] transition hover:border-[#0E3A3B] hover:text-[#0E3A3B]"
                title="Copy UPPC Registration Number"
              >
                {copiedKey === "UPPC" ? (
                  <Check className="h-3.5 w-3.5 text-[#2E7D5B]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
