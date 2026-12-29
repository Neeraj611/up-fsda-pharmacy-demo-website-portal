"use client";

import {
  MessageCircle,
  ShieldCheck,
  Snowflake,
  Stethoscope,
} from "lucide-react";
import { Translations } from "@/data/translations";

interface PromiseStripProps {
  t: Translations;
}

const ICONS = [ShieldCheck, Snowflake, Stethoscope, MessageCircle];

export function PromiseStrip({ t }: PromiseStripProps) {
  return (
    <section
      id="services"
      aria-label="Pharmacy standards and services"
      className="scroll-mt-17 border-b border-[#E5E7E3] bg-[#FAF9F6] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.promises.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <article
                key={item.title}
                className="rounded-xl border border-[#E5E7E3] bg-white p-5 transition-colors duration-200 hover:border-[#0E3A3B]/35"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E7E3] bg-[#FAF9F6] text-[#0E3A3B]">
                  <Icon className="h-5 w-5 stroke-[1.75]" />
                </div>
                <h2 className="mt-4 font-serif text-lg font-medium leading-snug text-[#0E3A3B]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#52605E]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
