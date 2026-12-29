"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  PackageSearch,
  Search,
  X,
} from "lucide-react";
import {
  CategoryFilter,
  Language,
  Medicine,
  PharmacyProfile,
  PortalMode,
} from "@/types/pharmacy";
import { Translations } from "@/data/translations";
import { formatINR, formatTimestamp } from "@/lib/csv";
import { ScheduleBadge, StatusBadge } from "./StatusBadge";
import { PtrPtcTooltip } from "./PtrPtcTooltip";

const PAGE_SIZE = 6;
type StockTab = "all" | "in_stock" | "low_stock";

interface MedicineDirectoryProps {
  medicines: Medicine[];
  profile: PharmacyProfile;
  displayName: string;
  mode: PortalMode;
  language: Language;
  lastUpdated: string;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  onOpenDemoDrawer: () => void;
  t: Translations;
}

function getCategoryFilterKey(med: Medicine): CategoryFilter {
  const cat = med.category.toLowerCase();
  const name = med.brandName.toLowerCase();
  if (
    cat.includes("antipyretic") ||
    cat.includes("analgesic") ||
    cat.includes("pain") ||
    cat.includes("fever")
  ) {
    return "fever_pain";
  }
  if (cat.includes("antibiotic")) {
    return "antibiotics";
  }
  if (
    cat.includes("cardiac") ||
    cat.includes("hypertensive") ||
    cat.includes("lipid") ||
    cat.includes("antiplatelet")
  ) {
    return "cardiac";
  }
  if (cat.includes("diabet")) {
    return "diabetes";
  }
  if (cat.includes("critical") || name.includes("injection")) {
    return "critical_care";
  }
  return "all";
}

export function MedicineDirectory({
  medicines,
  profile,
  displayName,
  mode,
  language,
  lastUpdated,
  searchQuery,
  onSearchQueryChange,
  onOpenDemoDrawer,
  t,
}: MedicineDirectoryProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [stockFilter, setStockFilter] = useState<StockTab>("all");
  const [page, setPage] = useState(1);

  const waPhone = profile.contactPhone.replace(/[^+\d]/g, "").replace(/^\+/, "");
  const buildWhatsappHref = (medName: string) =>
    `https://wa.me/${waPhone}?text=${encodeURIComponent(
      `Hi ${displayName}, is ${medName} currently available?`
    )}`;

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: t.categoryAll },
    { id: "fever_pain", label: t.categoryFeverPain },
    { id: "antibiotics", label: t.categoryAntibiotics },
    { id: "cardiac", label: t.categoryCardiac },
    { id: "diabetes", label: t.categoryDiabetes },
    { id: "critical_care", label: t.categoryCriticalCare },
  ];

  const categoryCounts = useMemo(() => {
    const map: Record<CategoryFilter, number> = {
      all: medicines.length,
      fever_pain: 0,
      antibiotics: 0,
      cardiac: 0,
      diabetes: 0,
      critical_care: 0,
    };
    for (const m of medicines) {
      const key = getCategoryFilterKey(m);
      if (key !== "all") map[key]++;
    }
    return map;
  }, [medicines]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return medicines.filter((item) => {
      if (stockFilter !== "all" && item.stockStatus !== stockFilter) {
        return false;
      }
      if (
        categoryFilter !== "all" &&
        getCategoryFilterKey(item) !== categoryFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.brandName.toLowerCase().includes(q) ||
        item.genericName.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [medicines, searchQuery, stockFilter, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  useEffect(() => {
    setPage(1);
  }, [searchQuery, stockFilter, categoryFilter, medicines.length]);

  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const paginated = filtered.slice(startIdx, startIdx + PAGE_SIZE);
  const endIdx = Math.min(startIdx + PAGE_SIZE, filtered.length);

  const handleReset = () => {
    onSearchQueryChange("");
    setCategoryFilter("all");
    setStockFilter("all");
    setPage(1);
  };

  return (
    <section
      id="stock-directory"
      aria-labelledby="directory-heading"
      className="scroll-mt-17 border-b border-[#E5E7E3] bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header Row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5B6665]">
              {t.directoryEyebrow}
            </p>
            <h2
              id="directory-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-[-0.015em] text-[#0E3A3B] sm:text-[2.35rem]"
            >
              {t.directoryTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52605E]">
              {mode === "hospital"
                ? t.directorySubtitleHospital
                : t.directorySubtitleRetail}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7E3] bg-[#FAF9F6] px-3 py-1.5 font-mono text-[11px] text-[#3D4A49]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2E7D5B]" />
              <span>{t.stockLastUpdated}:</span>
              <time
                dateTime={lastUpdated}
                suppressHydrationWarning
                className="font-semibold tabular-nums text-[#0E3A3B]"
              >
                {formatTimestamp(lastUpdated, language)}
              </time>
            </div>

            <button
              type="button"
              onClick={onOpenDemoDrawer}
              className="no-print inline-flex items-center gap-1.5 rounded-lg border border-[#D5DEDD] bg-white px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#0E3A3B] transition hover:border-[#0E3A3B]"
            >
              {mode === "hospital" ? t.hospitalShort : t.retailShort}
            </button>
          </div>
        </div>

        {/* Search + Category + Stock Filter Bar */}
        <div className="mt-7 rounded-xl border border-[#E5E7E3] bg-[#FAF9F6] p-3.5 sm:p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667372]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full rounded-lg border border-[#D8DCD6] bg-white py-2.5 pl-10 pr-9 text-sm text-[#172121] placeholder:text-[#7E8987] transition focus:border-[#0E3A3B] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchQueryChange("")}
                  aria-label={t.clearSearch}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#667372] hover:bg-[#FAF9F6]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Stock filter: All / In Stock / Low Stock */}
            <div
              role="group"
              aria-label="Filter by availability"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#E5E7E3] bg-white p-1"
            >
              {(
                [
                  { id: "all", label: t.filterAll },
                  { id: "in_stock", label: t.filterInStock },
                  { id: "low_stock", label: t.filterLowStock },
                ] as const
              ).map((opt) => {
                const active = stockFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setStockFilter(opt.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-[#0E3A3B] text-[#FAF9F6]"
                        : "text-[#52605E] hover:bg-[#FAF9F6] hover:text-[#0E3A3B]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category pills */}
          <div className="no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto border-t border-[#E5E7E3] pt-3">
            {categories.map((cat) => {
              const active = categoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                    active
                      ? "border-[#0E3A3B] bg-[#0E3A3B] text-[#FAF9F6]"
                      : "border-[#D8DCD6] bg-white text-[#3D4A49] hover:border-[#0E3A3B]/50 hover:text-[#0E3A3B]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      active ? "text-[#C9D8D6]" : "text-[#7E8987]"
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-5 rounded-xl border border-dashed border-[#CFD4CE] bg-[#FAF9F6] px-6 py-14 text-center">
            <PackageSearch className="mx-auto h-7 w-7 text-[#667372]" />
            <h3 className="mt-3 font-serif text-xl font-medium text-[#0E3A3B]">
              {t.noResultsTitle}
            </h3>
            <p className="mt-1 text-sm text-[#5B6665]">{t.noResultsBody}</p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 rounded-lg bg-[#0E3A3B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0B2A2B]"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="mt-5 hidden overflow-hidden rounded-xl border border-[#E5E7E3] bg-white md:block">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#E5E7E3] bg-[#FAF9F6] font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#5B6665]">
                      {mode === "retail" ? (
                        <>
                          <th className="px-5 py-3.5">{t.colMedicineSalt}</th>
                          <th className="px-4 py-3.5">{t.colFormCategory}</th>
                          <th className="px-4 py-3.5">{t.colAvailability}</th>
                          <th className="px-4 py-3.5 text-right">{t.colMrp}</th>
                          <th className="px-5 py-3.5 text-right">
                            {t.colInquire}
                          </th>
                        </>
                      ) : (
                        <>
                          <th className="px-4 py-3.5">{t.colMedicineSalt}</th>
                          <th className="px-3 py-3.5">{t.colManufacturer}</th>
                          <th className="px-3 py-3.5">{t.colAvailability}</th>
                          <th className="px-3 py-3.5 text-right">
                            <span className="inline-flex items-center justify-end gap-1">
                              {t.colPtr}
                              <PtrPtcTooltip t={t} align="right" />
                            </span>
                          </th>
                          <th className="px-3 py-3.5 text-right">
                            <span className="inline-flex items-center justify-end gap-1">
                              {t.colPtc}
                              <PtrPtcTooltip t={t} align="right" />
                            </span>
                          </th>
                          <th className="px-3 py-3.5 text-right">{t.colMrp}</th>
                          <th className="px-4 py-3.5 text-right">
                            {t.colInquire}
                          </th>
                        </>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEFE9] text-sm">
                    {paginated.map((med) => (
                      <tr
                        key={med.id}
                        className="transition-colors hover:bg-[#FAF9F6]"
                      >
                        {mode === "retail" ? (
                          <>
                            <td className="px-5 py-4">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-semibold text-[#172121]">
                                  {med.brandName}
                                </span>
                                <ScheduleBadge
                                  schedule={med.schedule}
                                  prefix={t.schedulePrefix}
                                />
                              </div>
                              <p className="mt-0.5 text-xs text-[#5B6665]">
                                {med.genericName}
                              </p>
                            </td>
                            <td className="px-4 py-4">
                              <p className="text-xs font-medium text-[#172121]">
                                {med.dosageForm} • {med.packSize}
                              </p>
                              <p className="text-[11px] text-[#667372]">
                                {med.category}
                              </p>
                            </td>
                            <td className="px-4 py-4">
                              <StatusBadge status={med.stockStatus} t={t} />
                            </td>
                            <td className="px-4 py-4 text-right font-mono text-[14px] font-semibold tabular-nums text-[#0E3A3B]">
                              {formatINR(med.mrp)}
                            </td>
                            <td className="px-5 py-4 text-right">
                              <a
                                href={buildWhatsappHref(med.brandName)}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={t.askOnWhatsapp}
                                aria-label={`${t.askOnWhatsapp} — ${med.brandName}`}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7E3] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0E3A3B] transition hover:border-[#C86432] hover:bg-[#FDF6F2] hover:text-[#B05325]"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                <span className="hidden lg:inline">
                                  WhatsApp
                                </span>
                              </a>
                            </td>
                          </>
                        ) : (
                          <>
                            <td className="px-4 py-4 align-top">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-semibold text-[#172121]">
                                  {med.brandName}
                                </span>
                                <ScheduleBadge
                                  schedule={med.schedule}
                                  prefix={t.schedulePrefix}
                                />
                              </div>
                              <p className="mt-0.5 text-[11px] text-[#5B6665]">
                                {med.genericName}
                              </p>
                            </td>
                            <td className="px-3 py-4 align-top text-xs text-[#465352]">
                              {med.manufacturer}
                            </td>
                            <td className="px-3 py-4 align-top">
                              <StatusBadge status={med.stockStatus} t={t} />
                            </td>
                            <td className="px-3 py-4 text-right align-top font-mono text-xs font-medium tabular-nums text-[#5B6665]">
                              {formatINR(med.ptr)}
                            </td>
                            <td className="px-3 py-4 text-right align-top font-mono text-[13px] font-semibold tabular-nums text-[#0E3A3B]">
                              {formatINR(med.ptc)}
                            </td>
                            <td className="px-3 py-4 text-right align-top font-mono text-xs font-medium tabular-nums text-[#667372]">
                              {formatINR(med.mrp)}
                            </td>
                            <td className="px-4 py-4 text-right align-top">
                              <a
                                href={buildWhatsappHref(med.brandName)}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={t.askOnWhatsapp}
                                aria-label={`${t.askOnWhatsapp} — ${med.brandName}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7E3] bg-white text-[#0E3A3B] transition hover:border-[#C86432] hover:bg-[#FDF6F2] hover:text-[#B05325]"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                              </a>
                            </td>
                          </>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile High-Contrast 2-Line Cards (Zero Horizontal Scroll) */}
            <div className="mt-4 space-y-2.5 md:hidden">
              {paginated.map((med) => (
                <article
                  key={med.id}
                  className="rounded-xl border border-[#E5E7E3] bg-white px-3.5 py-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <h3 className="text-[14px] font-semibold text-[#172121]">
                          {med.brandName}
                        </h3>
                        <ScheduleBadge
                          schedule={med.schedule}
                          prefix={t.schedulePrefix}
                        />
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-[#5B6665]">
                        {mode === "hospital"
                          ? `${med.genericName} • ${med.manufacturer}`
                          : med.genericName}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {mode === "retail" && (
                        <span className="font-mono text-[14px] font-semibold tabular-nums text-[#0E3A3B]">
                          {formatINR(med.mrp)}
                        </span>
                      )}
                      <a
                        href={buildWhatsappHref(med.brandName)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t.askOnWhatsapp} — ${med.brandName}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7E3] bg-[#FAF9F6] text-[#C86432]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFEFE9] pt-2">
                    <StatusBadge status={med.stockStatus} t={t} />
                    {mode === "retail" ? (
                      <span className="text-[11px] text-[#667372]">
                        {med.dosageForm} • {med.packSize}
                      </span>
                    ) : (
                      <div className="flex flex-wrap items-center gap-x-2.5 font-mono text-[11px] tabular-nums">
                        <span className="text-[#5B6665]">
                          PTR {formatINR(med.ptr)}
                        </span>
                        <span className="font-semibold text-[#0E3A3B]">
                          PTC {formatINR(med.ptc)}
                        </span>
                        <span className="text-[#7E8987]">
                          MRP {formatINR(med.mrp)}
                        </span>
                        <PtrPtcTooltip t={t} align="right" />
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Clean Pagination Bar */}
            {totalPages > 1 && (
              <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-xl border border-[#E5E7E3] bg-[#FAF9F6] px-4 py-3 sm:flex-row">
                <p className="font-mono text-xs tabular-nums text-[#5B6665]">
                  {t.pageOfLabel(safePage, totalPages)} •{" "}
                  {t.showingRange(startIdx + 1, endIdx, filtered.length)}
                </p>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#D8DCD6] bg-white px-3 py-1.5 text-xs font-medium text-[#0E3A3B] transition hover:border-[#0E3A3B]/45 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{t.prevPage}</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                    (num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPage(num)}
                        aria-current={num === safePage ? "page" : undefined}
                        className={`h-8 w-8 rounded-lg font-mono text-xs font-semibold tabular-nums transition ${
                          num === safePage
                            ? "bg-[#0E3A3B] text-[#FAF9F6]"
                            : "border border-[#D8DCD6] bg-white text-[#465352] hover:border-[#0E3A3B]/45"
                        }`}
                      >
                        {num}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#D8DCD6] bg-white px-3 py-1.5 text-xs font-medium text-[#0E3A3B] transition hover:border-[#0E3A3B]/45 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span className="hidden sm:inline">{t.nextPage}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
