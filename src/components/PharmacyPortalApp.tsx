"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import {
  Language,
  Medicine,
  PharmacyProfile,
  PortalMode,
} from "@/types/pharmacy";
import {
  DEFAULT_PHARMACY_PROFILE,
  INITIAL_LAST_UPDATED,
  INITIAL_MEDICINES,
} from "@/data/mockPharmacy";
import { TRANSLATIONS } from "@/data/translations";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { PromiseStrip } from "./PromiseStrip";
import { MedicineDirectory } from "./MedicineDirectory";
import { ComplianceSection } from "./ComplianceSection";
import { StandeeAndVisitSection } from "./StandeeAndVisitSection";
import { TestimonialsAndFooter } from "./TestimonialsAndFooter";
import { StandeePrintModal } from "./StandeePrintModal";
import { SalesDemoDrawer } from "./SalesDemoDrawer";

function buildCleanDomain(storeName: string): string {
  const slug = storeName.toLowerCase().replace(/[^a-z0-9]/g, "");
  return `https://${slug || "arogyacarepharmacy"}.in`;
}

export function PharmacyPortalApp() {
  const [mode, setMode] = useState<PortalMode>("retail");
  const [language, setLanguage] = useState<Language>("en");
  const [profile, setProfile] = useState<PharmacyProfile>(
    DEFAULT_PHARMACY_PROFILE
  );
  const [medicines, setMedicines] = useState<Medicine[]>(INITIAL_MEDICINES);
  const [searchQuery, setSearchQuery] = useState("");
  const [lastUpdated, setLastUpdated] = useState<string>(INITIAL_LAST_UPDATED);
  const [deployedOrigin, setDeployedOrigin] = useState<string | null>(null);
  const [isDemoDrawerOpen, setIsDemoDrawerOpen] = useState(false);
  const [isStandeeOpen, setIsStandeeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const host = window.location.hostname;
    const isLocal =
      host === "localhost" || host === "127.0.0.1" || host.startsWith("192.168.");
    if (!isLocal && window.location.origin) {
      setDeployedOrigin(window.location.origin);
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language === "hi" ? "hi" : "en";
    }
  }, [language]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const t = TRANSLATIONS[language];

  const displayName = useMemo(() => {
    if (profile.customName.trim()) return profile.customName.trim();
    return mode === "hospital" ? profile.hospitalName : profile.retailName;
  }, [mode, profile.customName, profile.hospitalName, profile.retailName]);

  const portalUrl = useMemo(() => {
    if (deployedOrigin) return deployedOrigin;
    return buildCleanDomain(displayName);
  }, [deployedOrigin, displayName]);

  const handleMedicinesUpdate = (next: Medicine[], summary: string) => {
    setMedicines(next);
    setLastUpdated(new Date().toISOString());
    setToast(summary);
  };

  const handleResetDemo = () => {
    setProfile(DEFAULT_PHARMACY_PROFILE);
    setMedicines(INITIAL_MEDICINES);
    setSearchQuery("");
    setLastUpdated(INITIAL_LAST_UPDATED);
    setToast("Defaults restored.");
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#FAF9F6] text-[#172121]">
      {/* 1. Minimalist Sticky Header */}
      <Navbar displayName={displayName} profile={profile} mode={mode} t={t} />

      <main className={`flex-1 ${isStandeeOpen ? "no-print" : ""}`}>
        {/* 2. Editorial Search-First Hero */}
        <HeroSection
          displayName={displayName}
          profile={profile}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          t={t}
        />

        {/* 3. Local Pharmacy Promise Strip */}
        <PromiseStrip t={t} />

        {/* 4. Live Medicine Stock & Transparency Directory */}
        <MedicineDirectory
          medicines={medicines}
          profile={profile}
          displayName={displayName}
          mode={mode}
          language={language}
          lastUpdated={lastUpdated}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onOpenDemoDrawer={() => setIsDemoDrawerOpen(true)}
          t={t}
        />

        {/* 5. UP FSDA Compliance & Licensing Ledger */}
        <ComplianceSection profile={profile} t={t} />

        {/* 6. Counter QR Standee & Visit Store Split */}
        <StandeeAndVisitSection
          profile={profile}
          displayName={displayName}
          portalUrl={portalUrl}
          mode={mode}
          onOpenPrintModal={() => setIsStandeeOpen(true)}
          t={t}
        />

        {/* 7. Neighborhood Testimonials & 3-Column Footer */}
        <TestimonialsAndFooter
          profile={profile}
          displayName={displayName}
          t={t}
        />
      </main>

      {/* Print-Ready A5/A4 Standee Modal */}
      <StandeePrintModal
        open={isStandeeOpen}
        onClose={() => setIsStandeeOpen(false)}
        profile={profile}
        displayName={displayName}
        portalUrl={portalUrl}
        t={t}
      />

      {/* 8. Discreet Floating Sales Demo Customizer Drawer */}
      <SalesDemoDrawer
        open={isDemoDrawerOpen}
        onOpenChange={setIsDemoDrawerOpen}
        mode={mode}
        onModeChange={setMode}
        language={language}
        onLanguageChange={setLanguage}
        profile={profile}
        displayName={displayName}
        onProfileUpdate={setProfile}
        onMedicinesUpdate={handleMedicinesUpdate}
        onResetDemo={handleResetDemo}
        currentCount={medicines.length}
        t={t}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-20 right-5 z-50 flex max-w-[calc(100vw-2.5rem)] items-start gap-2.5 rounded-xl border border-[#E5E7E3] bg-[#0E3A3B] px-4 py-3 text-xs font-medium text-[#FAF9F6] shadow-lg sm:max-w-sm"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C5B0]" />
          <span className="leading-snug">{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="ml-1 shrink-0 rounded p-0.5 text-[#B8CECB] hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
