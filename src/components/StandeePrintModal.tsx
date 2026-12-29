"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { FileText, Printer, UserCheck, X } from "lucide-react";
import { PharmacyProfile } from "@/types/pharmacy";
import { Translations } from "@/data/translations";

interface StandeePrintModalProps {
  open: boolean;
  onClose: () => void;
  profile: PharmacyProfile;
  displayName: string;
  portalUrl: string;
  t: Translations;
}

export function StandeePrintModal({
  open,
  onClose,
  profile,
  displayName,
  portalUrl,
  t,
}: StandeePrintModalProps) {
  const [size, setSize] = useState<"a5" | "a4">("a5");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="print-modal-root fixed inset-0 z-50 flex items-center justify-center bg-[#0B2A2B]/65 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t.standeeModalTitle}
    >
      <div className="print-modal-shell flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E5E7E3] bg-[#FAF9F6] shadow-2xl">
        {/* Toolbar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7E3] bg-white px-4 py-3 sm:px-6">
          <h3 className="font-serif text-base font-medium text-[#0E3A3B] sm:text-lg">
            {t.standeeModalTitle}
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-[#E5E7E3] bg-[#FAF9F6] p-0.5">
              <button
                type="button"
                onClick={() => setSize("a5")}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  size === "a5"
                    ? "bg-[#0E3A3B] text-[#FAF9F6]"
                    : "text-[#52605E] hover:text-[#0E3A3B]"
                }`}
              >
                {t.standeeSizeA5}
              </button>
              <button
                type="button"
                onClick={() => setSize("a4")}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  size === "a4"
                    ? "bg-[#0E3A3B] text-[#FAF9F6]"
                    : "text-[#52605E] hover:text-[#0E3A3B]"
                }`}
              >
                {t.standeeSizeA4}
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C86432] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#B05325]"
            >
              <Printer className="h-3.5 w-3.5" />
              {t.printNowBtn}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeBtn}
              className="rounded-lg p-1.5 text-[#5B6665] hover:bg-[#FAF9F6]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Standee Canvas */}
        <div className="print-canvas flex-1 overflow-y-auto p-4 sm:p-8">
          <div
            className={`standee-printable mx-auto overflow-hidden rounded-2xl border-[3px] border-[#0E3A3B] bg-[#FAF9F6] text-center shadow-lg ${
              size === "a5" ? "max-w-[440px]" : "max-w-[590px]"
            }`}
          >
            <div className="standee-band bg-[#0E3A3B] px-6 py-6 text-[#FAF9F6] sm:px-8 sm:py-7">
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#C9D8D6]">
                UP FSDA Compliant • {profile.circularRef}
              </p>
              <h1
                className={`mt-2.5 font-serif font-medium text-white ${
                  size === "a4" ? "text-4xl" : "text-3xl"
                }`}
              >
                {displayName}
              </h1>
              <p className="mt-1.5 text-xs text-[#D2DFDD] sm:text-sm">
                {profile.address}
              </p>
            </div>

            <div className="px-6 py-7 sm:px-8 sm:py-8">
              <div className="mx-auto inline-flex flex-col items-center rounded-xl border border-[#D8DCD6] bg-white p-4 sm:p-5">
                <QRCodeSVG
                  value={portalUrl}
                  size={size === "a4" ? 260 : 210}
                  level="H"
                  fgColor="#0E3A3B"
                  bgColor="#FFFFFF"
                />
              </div>

              <p
                className={`mx-auto mt-5 max-w-md font-serif font-medium text-[#0E3A3B] ${
                  size === "a4" ? "text-2xl" : "text-xl"
                }`}
              >
                {t.scanCaption}
              </p>

              <p className="mt-2 break-all rounded-lg border border-[#E5E7E3] bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-[#C86432]">
                {portalUrl}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
                <div className="rounded-xl border border-[#E5E7E3] bg-white p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#667372]">
                    <FileText className="h-3.5 w-3.5 text-[#0E3A3B]" />
                    Drug License No.
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold tabular-nums text-[#0E3A3B]">
                    20B: {profile.license20B}
                  </p>
                  <p className="font-mono text-xs font-semibold tabular-nums text-[#0E3A3B]">
                    21B: {profile.license21B}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E5E7E3] bg-white p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#667372]">
                    <UserCheck className="h-3.5 w-3.5 text-[#0E3A3B]" />
                    Registered Pharmacist
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#0E3A3B]">
                    {profile.pharmacistName}, {profile.pharmacistQualification}
                  </p>
                  <p className="font-mono text-xs text-[#465352]">
                    {profile.pharmacistRegNo}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E5E7E3] bg-white px-5 py-3 font-mono text-[10px] text-[#5B6665]">
              {t.standeeFooterNote}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
