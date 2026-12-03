"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Paintbrush } from "lucide-react";
import { useVcg } from "@/context/VcgContext";
import { SIGN_TYPES } from "@/lib/vcg-data";

export default function SignsDirectoryPage() {
  const { designVersion, pricing } = useVcg();
  const isA = designVersion === "A";

  return (
    <div className={isA ? "bg-white py-14 text-slate-900" : "bg-[#f4f7fb] py-14 text-slate-900"}>
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="max-w-3xl">
          <span className="text-xs font-bold tracking-[0.22em] text-blue-700 uppercase">
            Commercial Sign Divisions
          </span>
          <h1
            className={`mt-2 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl ${
              isA ? "font-display-a uppercase" : "font-display-b"
            }`}
          >
            Dedicated Fabrication Pages by Sign Type
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Explore structural specifications, code compliance, typical lead times, and starting
            pricing formulas for every signage division offered by VCG Printing.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {SIGN_TYPES.map((sign) => {
            const rate = pricing.rates[sign.slug];
            return (
              <div
                key={sign.slug}
                className={`group flex flex-col justify-between overflow-hidden border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-xl ${
                  isA ? "rounded-sm" : "rounded-2xl"
                }`}
              >
                <div>
                  <div className="relative h-56 overflow-hidden bg-slate-100">
                    <Image
                      src={sign.imageUrl}
                      alt={sign.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 rounded bg-blue-700 px-3 py-1 text-xs font-bold tracking-wider text-white uppercase shadow">
                      {sign.name}
                    </span>
                    <span className="absolute right-4 bottom-4 rounded bg-white/95 px-2.5 py-1 text-xs font-bold text-slate-900 shadow">
                      From ${rate.basePrice.toLocaleString()} + ${rate.ratePerSqFt}/sq ft
                    </span>
                  </div>

                  <div className="p-7">
                    <div className="text-xs font-semibold text-blue-700">
                      Lead Time: {sign.leadTime}
                    </div>
                    <h2 className="mt-2 text-xl font-bold text-slate-950">{sign.tagline}</h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{sign.overview}</p>

                    <div className="mt-5 grid gap-2 sm:grid-cols-2">
                      {sign.applications.map((app) => (
                        <div key={app} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                          <span>{app}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-7 py-4">
                  <Link
                    href={`/signs/${sign.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-900 uppercase transition hover:text-blue-700"
                  >
                    Full Specs <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/customizer?type=${sign.slug}`}
                    className="inline-flex items-center gap-1.5 rounded bg-blue-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-800"
                  >
                    <Paintbrush className="h-3.5 w-3.5" />
                    Customize {sign.shortName}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
