"use client";

import { useRef, useState } from "react";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import {
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Printer,
} from "lucide-react";
import { PharmacyProfile, PortalMode } from "@/types/pharmacy";
import { Translations } from "@/data/translations";

interface StandeeAndVisitSectionProps {
  profile: PharmacyProfile;
  displayName: string;
  portalUrl: string;
  mode: PortalMode;
  onOpenPrintModal: () => void;
  t: Translations;
}

export function StandeeAndVisitSection({
  profile,
  displayName,
  portalUrl,
  mode,
  onOpenPrintModal,
  t,
}: StandeeAndVisitSectionProps) {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const hiddenCanvasRef = useRef<HTMLDivElement>(null);

  const cleanPhone = profile.contactPhone.replace(/[^+\d]/g, "");
  const waPhone = cleanPhone.replace(/^\+/, "");
  const waText = encodeURIComponent(
    `Hello ${displayName}, I am planning to visit your store and would like to confirm stock.`
  );
  const cityLabel = profile.city.trim() || "Hazratganj, Lucknow";

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(portalUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleDownloadPng = () => {
    const qrCanvas = hiddenCanvasRef.current?.querySelector("canvas");
    if (!qrCanvas) return;

    const width = 900;
    const height = 1240;
    const out = document.createElement("canvas");
    out.width = width;
    out.height = height;
    const ctx = out.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#FAF9F6";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "#0E3A3B";
    ctx.lineWidth = 12;
    ctx.strokeRect(26, 26, width - 52, height - 52);

    ctx.fillStyle = "#0E3A3B";
    ctx.fillRect(32, 32, width - 64, 250);

    ctx.fillStyle = "#C9D8D6";
    ctx.font = "600 20px ui-monospace, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.fillText(
      `UP FSDA VERIFIED  •  ${profile.circularRef}`,
      width / 2,
      100
    );

    ctx.fillStyle = "#FAF9F6";
    ctx.font = "600 48px Georgia, serif";
    ctx.fillText(displayName, width / 2, 174, width - 120);

    ctx.fillStyle = "#E8C5B0";
    ctx.font = "600 22px ui-monospace, Menlo, monospace";
    ctx.fillText(`DL: ${profile.license20B}`, width / 2, 230, width - 120);

    const qrSize = 460;
    const qrX = (width - qrSize) / 2;
    const qrY = 355;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(qrX - 28, qrY - 28, qrSize + 56, qrSize + 56);
    ctx.strokeStyle = "#D8DCD6";
    ctx.lineWidth = 3;
    ctx.strokeRect(qrX - 28, qrY - 28, qrSize + 56, qrSize + 56);
    ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);

    ctx.fillStyle = "#0E3A3B";
    ctx.font = "600 34px Georgia, serif";
    ctx.fillText(t.standeeCallout, width / 2, 916);

    ctx.fillStyle = "#C86432";
    ctx.font = "600 22px ui-monospace, Menlo, monospace";
    ctx.fillText(portalUrl, width / 2, 964, width - 120);

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(76, 1010, width - 152, 114);
    ctx.strokeStyle = "#E5E7E3";
    ctx.lineWidth = 2;
    ctx.strokeRect(76, 1010, width - 152, 114);

    ctx.fillStyle = "#172121";
    ctx.font = "600 21px system-ui, sans-serif";
    ctx.fillText(
      `Pharmacist: ${profile.pharmacistName}, ${profile.pharmacistQualification}`,
      width / 2,
      1056,
      width - 180
    );
    ctx.fillStyle = "#5B6665";
    ctx.font = "500 19px ui-monospace, Menlo, monospace";
    ctx.fillText(
      `UPPC: ${profile.pharmacistRegNo}   |   21B: ${profile.license21B}`,
      width / 2,
      1096,
      width - 180
    );

    ctx.fillStyle = "#667372";
    ctx.font = "500 18px system-ui, sans-serif";
    ctx.fillText(
      "Public Transparency Portal • Not an e-pharmacy",
      width / 2,
      1176
    );

    const slug =
      displayName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") || "pharmacy";
    const link = document.createElement("a");
    link.download = `${slug}-a5-standee.png`;
    link.href = out.toDataURL("image/png");
    link.click();

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <section
      id="visit-store"
      aria-label="Counter QR Standee and Store Visit Information"
      className="no-print scroll-mt-17 border-b border-[#E5E7E3] bg-[#FAF9F6] py-14 sm:py-20"
    >
      {/* Hidden high-res QR canvas for PNG export */}
      <div ref={hiddenCanvasRef} className="sr-only" aria-hidden="true">
        <QRCodeCanvas
          value={portalUrl}
          size={460}
          level="H"
          fgColor="#0E3A3B"
          bgColor="#FFFFFF"
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Printable Billing Counter QR Standee */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E5E7E3] bg-white p-6 sm:p-8 lg:col-span-6">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5B6665]">
                {t.qrEyebrow}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.015em] text-[#0E3A3B] sm:text-3xl">
                {t.qrTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52605E]">
                {t.qrSubtitle}
              </p>

              {/* Acrylic Countertop Standee Mockup */}
              <div className="mt-7 flex flex-col items-center">
                <div className="w-full max-w-[272px] rounded-t-2xl rounded-b-lg border-[4px] border-[#FFFFFF] bg-[#FAF9F6] p-1 shadow-[0_20px_40px_-14px_rgba(14,58,59,0.28),0_0_0_1px_#D8DCD6]">
                  <div className="overflow-hidden rounded-xl border border-[#E5E7E3] bg-white text-center">
                    <div className="bg-[#0E3A3B] px-4 py-3 text-[#FAF9F6]">
                      <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#C9D8D6]">
                        UP FSDA VERIFIED
                      </p>
                      <p className="mt-1 truncate font-serif text-base font-medium">
                        {displayName}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[9.5px] text-[#E8C5B0]">
                        DL: {profile.license20B}
                      </p>
                    </div>
                    <div className="flex flex-col items-center px-4 py-4">
                      <div className="rounded-lg border border-[#E5E7E3] bg-white p-2">
                        <QRCodeSVG
                          value={portalUrl}
                          size={136}
                          level="H"
                          fgColor="#0E3A3B"
                          bgColor="#FFFFFF"
                        />
                      </div>
                      <p className="mt-2.5 font-serif text-[14px] font-medium text-[#0E3A3B]">
                        {t.standeeCallout}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[9.5px] text-[#5B6665]">
                        {portalUrl}
                      </p>
                    </div>
                  </div>
                </div>
                {/* Base pedestal */}
                <div className="h-3 w-full max-w-[288px] rounded-b-md bg-[#0E3A3B] shadow-[0_10px_18px_-6px_rgba(14,58,59,0.45)]" />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 border-t border-[#E5E7E3] pt-5 sm:justify-start">
              <button
                type="button"
                onClick={onOpenPrintModal}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E3A3B] px-4 py-2.5 text-xs font-semibold text-[#FAF9F6] transition hover:bg-[#0B2A2B]"
              >
                <Printer className="h-3.5 w-3.5" />
                {t.printStandeeBtn}
              </button>

              <button
                type="button"
                onClick={handleDownloadPng}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8DCD6] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-semibold text-[#0E3A3B] transition hover:border-[#0E3A3B]/50"
              >
                {downloaded ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#2E7D5B]" />
                    {t.downloadedPngBtn}
                  </>
                ) : (
                  <>
                    <Download className="h-3.5 w-3.5" />
                    {t.downloadPngBtn}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8DCD6] bg-white px-3.5 py-2.5 text-xs font-medium text-[#465352] transition hover:border-[#0E3A3B]/45"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#2E7D5B]" />
                    {t.copiedUrlBtn}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {t.copyUrlBtn}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Visit Our Store + Muted Editorial Map Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E5E7E3] bg-white p-6 sm:p-8 lg:col-span-6">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5B6665]">
                {t.visitEyebrow}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.015em] text-[#0E3A3B] sm:text-3xl">
                {t.visitTitle}
              </h2>

              {/* Calm Styled Lucknow Map Card */}
              <div className="relative mt-5 h-52 overflow-hidden rounded-xl border border-[#E5E7E3] bg-[#F2F1EC]">
                <svg
                  viewBox="0 0 600 320"
                  className="absolute inset-0 h-full w-full object-cover"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="600" height="320" fill="#F2F1EC" />
                  <rect
                    x="32"
                    y="28"
                    width="124"
                    height="78"
                    rx="10"
                    fill="#DCE5DE"
                  />
                  <rect
                    x="432"
                    y="198"
                    width="140"
                    height="94"
                    rx="12"
                    fill="#DCE5DE"
                  />
                  <g stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round">
                    <line x1="0" y1="78" x2="600" y2="78" />
                    <line x1="0" y1="168" x2="600" y2="168" />
                    <line x1="0" y1="258" x2="600" y2="258" />
                    <line x1="140" y1="0" x2="140" y2="320" />
                    <line x1="300" y1="0" x2="300" y2="320" />
                    <line x1="468" y1="0" x2="468" y2="320" />
                  </g>
                  <path
                    d="M -10 218 Q 160 190 300 168 T 610 112"
                    stroke="#FFFFFF"
                    strokeWidth="16"
                    fill="none"
                  />
                  <path
                    d="M -10 218 Q 160 190 300 168 T 610 112"
                    stroke="#B8C2BC"
                    strokeWidth="1.2"
                    strokeDasharray="6 6"
                    fill="none"
                  />
                  <circle cx="164" cy="196" r="9" fill="#0E3A3B" />
                  <text
                    x="164"
                    y="200"
                    textAnchor="middle"
                    fill="#FAF9F6"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="ui-monospace, monospace"
                  >
                    M
                  </text>
                  <text
                    x="164"
                    y="222"
                    textAnchor="middle"
                    fill="#3D4A49"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="system-ui, sans-serif"
                  >
                    Metro Station
                  </text>
                </svg>

                {/* Location label & Pin */}
                <div className="relative z-10 flex h-full flex-col items-center justify-center">
                  <span className="rounded-lg bg-[#0E3A3B] px-3 py-1 font-mono text-[11px] font-medium text-[#FAF9F6] shadow-md">
                    {displayName}
                  </span>
                  <span className="mt-1.5 flex h-9 w-9 items-center justify-center rounded-full border-3 border-white bg-[#C86432] text-white shadow-md">
                    <MapPin className="h-4 w-4" />
                  </span>
                </div>

                <div className="absolute bottom-2.5 left-2.5 rounded-md border border-[#E5E7E3] bg-white/95 px-2.5 py-1 font-mono text-[10px] font-medium text-[#3D4A49]">
                  {cityLabel}
                </div>
              </div>

              {/* Store Details */}
              <div className="mt-5 space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0E3A3B]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#667372]">
                      {t.visitAddressLabel}
                    </p>
                    <p className="mt-0.5 text-[13px] font-medium leading-snug text-[#172121]">
                      {profile.address}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5B6665]">
                      {t.visitLandmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#EFEFE9] pt-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0E3A3B]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#667372]">
                      {t.visitHoursLabel}
                    </p>
                    <p className="mt-0.5 text-[13px] font-semibold text-[#172121]">
                      {mode === "hospital"
                        ? "Mon – Sun: Open 24 × 7"
                        : t.visitHoursValue}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 border-t border-[#EFEFE9] pt-3 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0E3A3B]" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#667372]">
                        {t.visitPhoneLabel}
                      </p>
                      <a
                        href={`tel:${cleanPhone}`}
                        className="mt-0.5 block font-mono text-[13px] font-semibold tabular-nums text-[#0E3A3B] hover:underline"
                      >
                        {profile.contactPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C86432]" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#667372]">
                        {t.visitWhatsappLabel}
                      </p>
                      <a
                        href={`https://wa.me/${waPhone}?text=${waText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#C86432] hover:underline"
                      >
                        Chat on WhatsApp
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[#E5E7E3] pt-5">
              <a
                href={profile.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C86432] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#B05325] sm:w-auto"
              >
                <Navigation className="h-3.5 w-3.5" />
                {t.getDirectionsBtn}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
