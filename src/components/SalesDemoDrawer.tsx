"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  RotateCcw,
  SlidersHorizontal,
  UploadCloud,
  X,
} from "lucide-react";
import {
  Language,
  Medicine,
  PharmacyProfile,
  PortalMode,
} from "@/types/pharmacy";
import { SAMPLE_WEEKLY_CSV } from "@/data/mockPharmacy";
import { Translations } from "@/data/translations";
import { parseMedicineCsv } from "@/lib/csv";

interface SalesDemoDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: PortalMode;
  onModeChange: (mode: PortalMode) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  profile: PharmacyProfile;
  displayName: string;
  onProfileUpdate: (next: PharmacyProfile) => void;
  onMedicinesUpdate: (medicines: Medicine[], summary: string) => void;
  onResetDemo: () => void;
  currentCount: number;
  t: Translations;
}

export function SalesDemoDrawer({
  open,
  onOpenChange,
  mode,
  onModeChange,
  language,
  onLanguageChange,
  profile,
  displayName,
  onProfileUpdate,
  onMedicinesUpdate,
  onResetDemo,
  currentCount,
  t,
}: SalesDemoDrawerProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<{
    type: "success" | "error" | "info";
    message: string;
    warnings?: string[];
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onOpenChange]);

  const updateFieldLive = <K extends keyof PharmacyProfile>(
    key: K,
    value: PharmacyProfile[K]
  ) => {
    onProfileUpdate({ ...profile, [key]: value });
  };

  const processCsvText = (csvText: string, sourceLabel: string) => {
    const result = parseMedicineCsv(csvText);
    if (result.medicines.length === 0) {
      setUploadStatus({
        type: "error",
        message:
          result.warnings[0] ||
          "Could not parse any medicines from this CSV file.",
      });
      return;
    }

    const diff = result.medicines.length - currentCount;
    const diffText =
      diff > 0
        ? ` (+${diff} added)`
        : diff < 0
        ? ` (${diff} removed)`
        : "";
    const summary = `Updated ${result.medicines.length} medicines from ${sourceLabel}${diffText}. Timestamp refreshed.`;

    onMedicinesUpdate(result.medicines, summary);
    setUploadStatus({
      type: "success",
      message: summary,
      warnings: result.warnings.length > 0 ? result.warnings : undefined,
    });
  };

  const handleFile = async (file: File) => {
    const lowerName = file.name.toLowerCase();
    if (lowerName.endsWith(".xlsx") || lowerName.endsWith(".xls")) {
      setUploadStatus({
        type: "info",
        message:
          'Excel workbook detected. Save it as ".csv" in Excel or click "Load Sample Weekly Update" below.',
      });
      return;
    }

    if (!lowerName.endsWith(".csv") && !lowerName.endsWith(".txt")) {
      setUploadStatus({
        type: "error",
        message: "Please upload a valid .csv file.",
      });
      return;
    }

    const text = await file.text();
    processCsvText(text, file.name);
  };

  const handleDownloadTemplate = () => {
    const blob = new Blob([SAMPLE_WEEKLY_CSV], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "up-fsda-weekly-stock-template.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    onResetDemo();
    setUploadStatus({
      type: "info",
      message: "Restored default Arogya Care Pharmacy & 15 medicines.",
    });
  };

  return (
    <>
      {/* Discreet fixed bottom-right trigger */}
      <button
        type="button"
        onClick={() => onOpenChange(true)}
        className="no-print fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-[#0E3A3B]/20 bg-[#0E3A3B] px-4 py-2.5 text-xs font-semibold text-[#FAF9F6] shadow-[0_8px_24px_rgba(14,58,59,0.28)] transition hover:bg-[#0B2A2B] active:scale-[0.98]"
        aria-label={t.demoBtn}
      >
        <SlidersHorizontal className="h-3.5 w-3.5 text-[#E8C5B0]" />
        <span className="hidden sm:inline">{t.demoBtn}</span>
        <span className="sm:hidden">{t.demoBtnShort}</span>
      </button>

      {/* Slide-Over Customizer Drawer */}
      {open && (
        <div
          className="no-print fixed inset-0 z-50 flex justify-end bg-[#0B2A2B]/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={t.demoTitle}
          onClick={(e) => {
            if (e.target === e.currentTarget) onOpenChange(false);
          }}
        >
          <div className="flex h-full w-full max-w-md flex-col border-l border-[#E5E7E3] bg-[#FAF9F6] shadow-2xl">
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[#E5E7E3] bg-[#0E3A3B] px-5 py-4 text-[#FAF9F6]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B8CECB]">
                  Sales Pitch Controls
                </p>
                <h2 className="mt-0.5 font-serif text-xl font-medium text-white">
                  {t.demoTitle}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#D2DFDD]">
                  {t.demoSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label={t.closeBtn}
                className="shrink-0 rounded-lg p-1.5 text-[#C9D8D6] transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable All-in-One Pitch Controls */}
            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              {/* 1. Live Store Personalizer */}
              <section className="rounded-xl border border-[#E5E7E3] bg-white p-4">
                <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0E3A3B]">
                  {t.personalizerHeading}
                </h3>

                <div className="mt-3 space-y-3">
                  <div>
                    <label
                      htmlFor="demo-pharmacy-name"
                      className="block text-[11px] font-semibold text-[#3D4A49]"
                    >
                      {t.pharmacyNameLabel}
                    </label>
                    <input
                      id="demo-pharmacy-name"
                      type="text"
                      value={profile.customName}
                      onChange={(e) =>
                        updateFieldLive("customName", e.target.value)
                      }
                      placeholder={displayName}
                      className="mt-1 w-full rounded-lg border border-[#D8DCD6] bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#172121] focus:border-[#0E3A3B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-city"
                        className="block text-[11px] font-semibold text-[#3D4A49]"
                      >
                        {t.cityLabel}
                      </label>
                      <input
                        id="demo-city"
                        type="text"
                        value={profile.city}
                        onChange={(e) => updateFieldLive("city", e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#D8DCD6] bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#172121] focus:border-[#0E3A3B] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-phone"
                        className="block text-[11px] font-semibold text-[#3D4A49]"
                      >
                        {t.phoneLabel}
                      </label>
                      <input
                        id="demo-phone"
                        type="tel"
                        value={profile.contactPhone}
                        onChange={(e) =>
                          updateFieldLive("contactPhone", e.target.value)
                        }
                        className="mt-1 w-full rounded-lg border border-[#D8DCD6] bg-[#FAF9F6] px-3 py-2 font-mono text-xs text-[#172121] focus:border-[#0E3A3B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-license"
                        className="block text-[11px] font-semibold text-[#3D4A49]"
                      >
                        {t.licenseNoLabel}
                      </label>
                      <input
                        id="demo-license"
                        type="text"
                        value={profile.license20B}
                        onChange={(e) =>
                          updateFieldLive("license20B", e.target.value)
                        }
                        className="mt-1 w-full rounded-lg border border-[#D8DCD6] bg-[#FAF9F6] px-3 py-2 font-mono text-xs text-[#172121] focus:border-[#0E3A3B] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-pharmacist"
                        className="block text-[11px] font-semibold text-[#3D4A49]"
                      >
                        {t.pharmacistNameLabel}
                      </label>
                      <input
                        id="demo-pharmacist"
                        type="text"
                        value={profile.pharmacistName}
                        onChange={(e) =>
                          updateFieldLive("pharmacistName", e.target.value)
                        }
                        className="mt-1 w-full rounded-lg border border-[#D8DCD6] bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#172121] focus:border-[#0E3A3B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* 2. Mode Switcher (Retail vs Hospital) */}
              <section className="rounded-xl border border-[#E5E7E3] bg-white p-4">
                <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0E3A3B]">
                  {t.modeHeading}
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onModeChange("retail")}
                    className={`rounded-lg border px-3 py-2.5 text-left transition ${
                      mode === "retail"
                        ? "border-[#0E3A3B] bg-[#0E3A3B] text-[#FAF9F6]"
                        : "border-[#E5E7E3] bg-[#FAF9F6] text-[#3D4A49] hover:border-[#0E3A3B]/45"
                    }`}
                  >
                    <p className="text-xs font-semibold">{t.retailMode}</p>
                    <p
                      className={`mt-0.5 text-[10px] leading-snug ${
                        mode === "retail" ? "text-[#C9D8D6]" : "text-[#667372]"
                      }`}
                    >
                      {t.retailModeDesc}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onModeChange("hospital")}
                    className={`rounded-lg border px-3 py-2.5 text-left transition ${
                      mode === "hospital"
                        ? "border-[#0E3A3B] bg-[#0E3A3B] text-[#FAF9F6]"
                        : "border-[#E5E7E3] bg-[#FAF9F6] text-[#3D4A49] hover:border-[#0E3A3B]/45"
                    }`}
                  >
                    <p className="text-xs font-semibold">{t.hospitalMode}</p>
                    <p
                      className={`mt-0.5 text-[10px] leading-snug ${
                        mode === "hospital"
                          ? "text-[#C9D8D6]"
                          : "text-[#667372]"
                      }`}
                    >
                      {t.hospitalModeDesc}
                    </p>
                  </button>
                </div>
              </section>

              {/* 3. Language Toggle */}
              <section className="rounded-xl border border-[#E5E7E3] bg-white p-4">
                <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0E3A3B]">
                  {t.languageHeading}
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onLanguageChange("en")}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                      language === "en"
                        ? "border-[#0E3A3B] bg-[#0E3A3B] text-[#FAF9F6]"
                        : "border-[#E5E7E3] bg-[#FAF9F6] text-[#3D4A49]"
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => onLanguageChange("hi")}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                      language === "hi"
                        ? "border-[#0E3A3B] bg-[#0E3A3B] text-[#FAF9F6]"
                        : "border-[#E5E7E3] bg-[#FAF9F6] text-[#3D4A49]"
                    }`}
                  >
                    हिंदी (Hindi)
                  </button>
                </div>
              </section>

              {/* 4. Weekly Stock CSV Uploader */}
              <section className="rounded-xl border border-[#E5E7E3] bg-white p-4">
                <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0E3A3B]">
                  {t.csvHeading}
                </h3>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) void handleFile(file);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`mt-3 cursor-pointer rounded-xl border border-dashed p-5 text-center transition ${
                    isDragging
                      ? "border-[#C86432] bg-[#FDF6F2]"
                      : "border-[#CFD4CE] bg-[#FAF9F6] hover:border-[#0E3A3B]"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv,.xlsx,.xls,.txt"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void handleFile(file);
                      e.target.value = "";
                    }}
                  />
                  <UploadCloud className="mx-auto h-6 w-6 text-[#0E3A3B]" />
                  <p className="mt-2 text-xs font-semibold text-[#172121]">
                    {t.csvDropTitle}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#667372]">
                    {t.csvDropSubtitle}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      processCsvText(SAMPLE_WEEKLY_CSV, "Sample Weekly CSV")
                    }
                    className="flex-1 rounded-lg bg-[#C86432] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#B05325]"
                  >
                    {t.loadSampleCsvBtn}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadTemplate}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#D8DCD6] bg-white px-3 py-2 text-xs font-medium text-[#0E3A3B] hover:border-[#0E3A3B]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {t.downloadTemplateBtn}
                  </button>
                </div>

                {uploadStatus && (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded-lg border p-2.5 text-[11px] leading-relaxed ${
                      uploadStatus.type === "success"
                        ? "border-[#CBE0D6] bg-[#F1F8F4] text-[#1E5B43]"
                        : uploadStatus.type === "error"
                        ? "border-[#E7CFCB] bg-[#FBF2F0] text-[#8B3126]"
                        : "border-[#ECD6BA] bg-[#FDF6EC] text-[#8A5016]"
                    }`}
                  >
                    {uploadStatus.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <div>
                      <p className="font-semibold">{uploadStatus.message}</p>
                      {uploadStatus.warnings?.map((w) => (
                        <p key={w} className="mt-0.5">
                          • {w}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-[#E5E7E3] bg-white px-5 py-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-[#5B6665] transition hover:bg-[#FAF9F6] hover:text-[#0E3A3B]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t.resetDemoBtn}
              </button>

              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="rounded-lg border border-[#D8DCD6] bg-white px-4 py-1.5 text-xs font-semibold text-[#0E3A3B] hover:bg-[#FAF9F6]"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
