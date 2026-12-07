"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Paintbrush } from "lucide-react";
import { DivisionGroup, SIGN_TYPES } from "@/lib/vcg-data";
import { useVcg } from "@/context/VcgContext";

const GROUPS: ("All" | DivisionGroup)[] = [
  "All",
  "Signs & Architectural",
  "Marine & Automotive",
  "Print, Retail & Apparel",
  "Service, Welding & Global",
];

export function CategoryCarousel() {
  const { designVersion, pricing } = useVcg();
  const isA = designVersion === "A";
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeGroup, setActiveGroup] = useState<"All" | DivisionGroup>("All");

  const filtered =
    activeGroup === "All"
      ? SIGN_TYPES
      : SIGN_TYPES.filter((s) => s.group === activeGroup);

  const slideBy = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.floor(el.clientWidth * 0.78));
    el.scrollBy({
      left: dir === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const handleGroupChange = (grp: "All" | DivisionGroup) => {
    setActiveGroup(grp);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="mt-10">
      {/* Carousel Header Controls: Division Tabs + Chrome Left/Right Arrows */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2">
          {GROUPS.map((grp) => (
            <button
              key={grp}
              type="button"
              onClick={() => handleGroupChange(grp)}
              className={`cursor-pointer border px-3 py-1.5 text-xs font-bold transition ${
                isA ? "rounded-xs" : "rounded-full"
              } ${
                activeGroup === grp
                  ? "border-blue-700 bg-blue-700 text-white shadow-sm"
                  : "bg-chrome-button border-slate-300 text-slate-800 hover:border-slate-950"
              }`}
            >
              {grp}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 self-end md:self-auto">
          <span className="mr-2 text-xs font-semibold text-slate-500">
            {filtered.length} Categories
          </span>
          <button
            type="button"
            onClick={() => slideBy("left")}
            aria-label="Previous categories"
            className={`bg-chrome-button flex h-10 w-10 cursor-pointer items-center justify-center border border-slate-300 text-slate-900 transition hover:border-blue-700 hover:text-blue-700 ${
              isA ? "rounded-xs" : "rounded-full"
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => slideBy("right")}
            aria-label="Next categories"
            className={`bg-chrome-button flex h-10 w-10 cursor-pointer items-center justify-center border border-slate-300 text-slate-900 transition hover:border-blue-700 hover:text-blue-700 ${
              isA ? "rounded-xs" : "rounded-full"
            }`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Photographic Carousel Track */}
      <div
        ref={trackRef}
        className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:thin]"
      >
        {filtered.map((sign) => {
          const rate = pricing.rates[sign.slug] || sign;
          return (
            <div
              key={sign.slug}
              className={`bg-chrome-bezel group relative flex w-[285px] shrink-0 snap-start flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-600 hover:shadow-xl sm:w-[320px] ${
                isA ? "rounded-sm" : "rounded-2xl"
              }`}
            >
              {/* Full-Bleed Photo Card Top */}
              <Link href={`/signs/${sign.slug}`} className="relative block h-56 overflow-hidden bg-slate-900">
                <Image
                  src={sign.imageUrl}
                  alt={sign.name}
                  fill
                  sizes="320px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />

                <span className="bg-chrome-button absolute top-3 left-3 rounded-xs px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-slate-950 uppercase shadow">
                  {sign.group}
                </span>

                <div className="absolute right-4 bottom-3 left-4 text-white">
                  <div className="text-[11px] font-bold text-orange-400">
                    From ${rate.basePrice.toLocaleString()} + ${rate.ratePerSqFt}/sq ft
                  </div>
                  <h3
                    className={`mt-0.5 text-xl font-bold tracking-wide text-white ${
                      isA ? "font-display-a uppercase" : "font-display-b"
                    }`}
                  >
                    {sign.name}
                  </h3>
                </div>
              </Link>

              {/* Card Bottom Summary + Actions */}
              <div className="flex flex-1 flex-col justify-between bg-white p-5">
                <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {sign.heroSummary}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-xs font-bold">
                  <Link
                    href={`/signs/${sign.slug}`}
                    className="inline-flex items-center gap-1 text-slate-900 transition group-hover:text-blue-700"
                  >
                    View Specs
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href={`/customizer?type=${sign.slug}`}
                    className="inline-flex items-center gap-1 rounded bg-blue-700 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-blue-800"
                  >
                    <Paintbrush className="h-3 w-3" />
                    Customize
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
