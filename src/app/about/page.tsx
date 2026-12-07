"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Award, Building2, CheckCircle2, Compass, ShieldCheck, Truck } from "lucide-react";
import { useVcg } from "@/context/VcgContext";
import { COMPANY_INFO } from "@/lib/vcg-data";

export default function AboutPage() {
  const { designVersion } = useVcg();
  const isA = designVersion === "A";

  return (
    <div className={isA ? "bg-white py-14 text-slate-900" : "bg-[#f4f7fb] py-14 text-slate-900"}>
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold tracking-[0.22em] text-orange-600 uppercase">
              About {COMPANY_INFO.name}
            </span>
            <h1
              className={`mt-2 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl ${
                isA ? "font-display-a uppercase" : "font-display-b"
              }`}
            >
              {COMPANY_INFO.tagline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Located at {COMPANY_INFO.address}, {COMPANY_INFO.name} ({COMPANY_INFO.legalName})
              handles design, CNC routing, structural TIG/MIG welding, vehicle and boat wraps,
              marine yacht lettering, LED digital billboards, apparel embroidery, and international
              export crating under one roof.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-chrome-bezel overflow-hidden rounded-xl p-2">
              <div className="relative h-64 w-full overflow-hidden rounded-lg">
                <Image
                  src="/images/vcg-chrome-sign.png"
                  alt="VCG PRINTING & Signs Chrome Cabinet"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: ShieldCheck,
              title: "UL 48 & 170+ MPH Rated",
              desc: "Engineered for strict South Florida HVHZ 170+ MPH coastal hurricane wind codes and UL 48 electrical inspections.",
            },
            {
              icon: Compass,
              title: "In-House Welding & Permits",
              desc: "Structural aluminum/steel welding, CNC routing, landlord criteria packages, and stamped engineering.",
            },
            {
              icon: Truck,
              title: "International One-Stop Shop",
              desc: "Local bucket-truck installs, marine dockside yacht crews, and ISPM-15 export crating shipped worldwide.",
            },
            {
              icon: Award,
              title: "Chrome, Marine & Apparel",
              desc: "316 stainless yacht signs, 3M boat/fleet wraps, embroidery, screen printing, and dye sublimation.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-chrome-bezel group rounded-xl p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-600 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-950 text-white transition group-hover:bg-blue-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-slate-950">{item.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-chrome-bezel mt-12 rounded-xl p-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="flex items-center gap-2 text-xl font-bold text-slate-950">
                <Building2 className="h-5 w-5 text-blue-700" />
                Industries We Serve
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {[
                  "Auto Dealerships, Automakers and Commercial Service Fleets",
                  "Marine Shipyards, Superyachts, Charter Boats and Marinas",
                  "Commercial Plazas, Real Estate Developers and Billboards",
                  "Healthcare Towers, Restaurants, Lounges and Retail Chains",
                  "International Caribbean Resorts and Worldwide Retail Rollouts",
                ].map((ind) => (
                  <li key={ind} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-700" />
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-chrome-dark flex flex-col justify-between rounded-xl p-6 text-white">
              <div>
                <div className="text-xs font-bold tracking-widest text-orange-400 uppercase">
                  {COMPANY_INFO.motto}
                </div>
                <h3 className="mt-2 text-2xl font-extrabold">
                  Visualize Your Sign in 60 Seconds
                </h3>
                <p className="mt-2 text-sm text-slate-200">
                  Use our browser 2D customizer to preview your logo, calculate an estimate, and
                  lock your fabrication queue slot.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/customizer"
                  className="rounded bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-500"
                >
                  Open Sign Customizer
                </Link>
                <Link
                  href="/gallery"
                  className="bg-chrome-button rounded px-5 py-2.5 text-xs font-bold text-slate-950"
                >
                  View Completed Work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
