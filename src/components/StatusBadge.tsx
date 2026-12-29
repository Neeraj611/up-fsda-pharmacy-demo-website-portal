"use client";

import { DrugSchedule, StockStatus } from "@/types/pharmacy";
import { Translations } from "@/data/translations";

interface StatusBadgeProps {
  status: StockStatus;
  t: Translations;
}

export function StatusBadge({ status, t }: StatusBadgeProps) {
  if (status === "in_stock") {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#CBE0D6] bg-[#F1F8F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E5B43]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2E7D5B]" />
        {t.statusLabels.in_stock}
      </span>
    );
  }

  if (status === "low_stock") {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#ECD6BA] bg-[#FDF6EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#8A5016]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#C87A28]" />
        {t.statusLabels.low_stock}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E7CFCB] bg-[#FBF2F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#8B3126]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#B44437]" />
      {t.statusLabels.out_of_stock}
    </span>
  );
}

interface ScheduleBadgeProps {
  schedule: DrugSchedule;
  prefix: string;
}

export function ScheduleBadge({ schedule, prefix }: ScheduleBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-wide ${
        schedule === "H1"
          ? "border-[#E7CFCB] bg-[#FBF2F0] text-[#8B3126]"
          : schedule === "H"
          ? "border-[#D5DEDD] bg-[#F4F7F6] text-[#0E3A3B]"
          : "border-[#E5E7E3] bg-[#FAF9F6] text-[#5B6665]"
      }`}
    >
      {schedule === "OTC" ? "OTC" : `${prefix} ${schedule}`}
    </span>
  );
}
