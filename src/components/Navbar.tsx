"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { PharmacyProfile, PortalMode } from "@/types/pharmacy";
import { Translations } from "@/data/translations";

interface NavbarProps {
  displayName: string;
  profile: PharmacyProfile;
  mode: PortalMode;
  t: Translations;
}

export function ApothecaryEmblem({
  className = "h-8 w-8",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="0.75"
        y="0.75"
        width="34.5"
        height="34.5"
        rx="8"
        fill={inverted ? "#FFFFFF" : "#0E3A3B"}
        stroke={inverted ? "rgba(255,255,255,0.2)" : "#0E3A3B"}
        strokeWidth="1.5"
      />
      <rect
        x="15.8"
        y="9.5"
        width="4.4"
        height="17"
        rx="1"
        fill={inverted ? "#0E3A3B" : "#FAF9F6"}
      />
      <rect
        x="9.5"
        y="15.8"
        width="17"
        height="4.4"
        rx="1"
        fill={inverted ? "#0E3A3B" : "#FAF9F6"}
      />
    </svg>
  );
}

export function Navbar({ displayName, profile, mode, t }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { href: "#stock-directory", label: t.navStock },
    { href: "#services", label: t.navServices },
    { href: "#compliance", label: t.navCompliance },
    { href: "#visit-store", label: t.navVisit },
  ];

  const cleanPhone = profile.contactPhone.replace(/[^+\d]/g, "");
  const waPhone = cleanPhone.replace(/^\+/, "");
  const waText = encodeURIComponent(
    `Hello ${displayName}, I would like to inquire about current medicine stock availability.`
  );

  // Refined short wordmark for desktop/mobile
  const wordmark = displayName.replace(/\s+Pharmacy$/i, "").trim() || displayName;

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="no-print sticky top-0 z-40 border-b border-[#E5E7E3] bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto flex h-17 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left: Refined typographic wordmark + cross emblem */}
        <a
          href="#home"
          className="flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#0E3A3B]"
        >
          <ApothecaryEmblem className="h-9 w-9 shrink-0" />
          <div className="min-w-0 leading-none">
            <span className="block truncate font-serif text-xl font-semibold tracking-[-0.015em] text-[#0E3A3B] sm:text-[22px]">
              {wordmark}
            </span>
            <span className="mt-1 block truncate font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#5B6665]">
              {profile.city.trim()
                ? `EST. 2014 • ${profile.city.split(",").pop()?.trim().toUpperCase() || "LUCKNOW"}`
                : t.wordmarkSub}
            </span>
          </div>
        </a>

        {/* Center: Clean nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-medium text-[#3D4A49] transition hover:bg-[#EFEFE9] hover:text-[#0E3A3B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Open status + Terracotta WhatsApp CTA */}
        <div className="hidden items-center gap-3 sm:flex">
          <span className="hidden items-center gap-1.5 text-xs font-medium text-[#2F4F4A] xl:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[#2E7D5B]" />
            {mode === "hospital" ? t.navOpen24x7 : t.navOpenUntil}
          </span>

          <a
            href={`https://wa.me/${waPhone}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#C86432] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#B05325] active:scale-[0.98]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            {t.navWhatsappCta}
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${cleanPhone}`}
            aria-label={t.heroSecondaryCtaPrefix}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7E3] bg-white text-[#0E3A3B] sm:hidden"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7E3] bg-white text-[#0E3A3B]"
          >
            <Menu className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      </header>

      {/* Mobile Drawer portaled to document.body so backdrop-blur on <header> never traps position: fixed */}
      {mounted &&
        mobileOpen &&
        createPortal(
          <div className="no-print lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
            {/* Full-viewport Backdrop */}
            <div
              className="fixed inset-0 z-[90] bg-slate-950/50 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Full-height Slide-Over Drawer Panel */}
            <div className="fixed inset-y-0 right-0 z-[100] flex h-dvh w-[85%] max-w-sm flex-col justify-between overflow-y-auto border-l border-[#E5E7E3] bg-[#FAF9F6] shadow-2xl">
              <div>
                <div className="flex items-center justify-between border-b border-[#E5E7E3] px-4 py-4">
                  <div className="flex min-w-0 items-center gap-2">
                    <ApothecaryEmblem className="h-7.5 w-7.5 shrink-0" />
                    <span className="truncate font-serif text-lg font-semibold text-[#0E3A3B]">
                      {wordmark}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="rounded-lg p-1.5 text-[#5B6665] transition hover:bg-[#EFEFE9]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-1 px-3 py-4">
                  <p className="mb-3 flex items-center gap-1.5 px-3 text-xs font-medium text-[#2F4F4A]">
                    <span className="h-2 w-2 rounded-full bg-[#2E7D5B]" />
                    {mode === "hospital" ? t.navOpen24x7 : t.navOpenUntil}
                  </p>
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#172121] transition hover:bg-white hover:text-[#0E3A3B]"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-[#E5E7E3] bg-white p-4">
                <a
                  href={`https://wa.me/${waPhone}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#C86432] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#B05325]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.navWhatsappCta}
                </a>
                <a
                  href={`tel:${cleanPhone}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#E5E7E3] bg-[#FAF9F6] px-4 py-2.5 font-mono text-xs font-medium text-[#0E3A3B]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {profile.contactPhone}
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
