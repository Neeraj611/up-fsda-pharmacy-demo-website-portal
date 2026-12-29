"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Info, X } from "lucide-react";
import { Translations } from "@/data/translations";

interface PtrPtcTooltipProps {
  t: Translations;
  align?: "left" | "right";
}

export function PtrPtcTooltip({ t, align = "right" }: PtrPtcTooltipProps) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(
    null
  );
  const buttonRef = useRef<HTMLButtonElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const updatePosition = () => {
    const btn = buttonRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const tooltipWidth = Math.min(310, window.innerWidth - 24);
    let left = align === "right" ? rect.right - tooltipWidth : rect.left;
    if (left < 12) left = 12;
    if (left + tooltipWidth > window.innerWidth - 12) {
      left = window.innerWidth - tooltipWidth - 12;
    }
    const top = Math.min(rect.bottom + 8, window.innerHeight - 210);
    setCoords({ top: Math.max(12, top), left });
  };

  useLayoutEffect(() => {
    if (open) updatePosition();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, align]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        buttonRef.current?.contains(target) ||
        tooltipRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const handleScrollOrResize = () => updatePosition();

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <span
      className="inline-flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-label={t.ptrPtcInfoTitle}
        className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-full text-[#0E3A3B]/75 transition hover:bg-[#EFEFE9] hover:text-[#0E3A3B]"
      >
        <Info className="h-3.5 w-3.5" />
      </button>

      {open &&
        coords &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={tooltipRef}
            role="tooltip"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            style={{
              position: "fixed",
              top: `${coords.top}px`,
              left: `${coords.left}px`,
              width: "min(310px, calc(100vw - 24px))",
            }}
            className="z-50 rounded-xl border border-[#D8DCD6] bg-white p-3.5 text-left text-xs normal-case tracking-normal text-[#3D4A49] shadow-lg"
          >
            <div className="mb-2 flex items-center justify-between border-b border-[#E5E7E3] pb-2">
              <span className="font-serif text-sm font-medium text-[#0E3A3B]">
                {t.ptrPtcInfoTitle}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded p-0.5 text-[#667372] hover:bg-[#FAF9F6]"
                aria-label={t.closeBtn}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <ul className="space-y-2 leading-relaxed">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#667372]" />
                <span>{t.ptrExplanation}</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E3A3B]" />
                <span>{t.ptcExplanation}</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C86432]" />
                <span>{t.mrpExplanation}</span>
              </li>
            </ul>
          </div>,
          document.body
        )}
    </span>
  );
}
