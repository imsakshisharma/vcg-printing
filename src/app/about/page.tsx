"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Award, Building2, CheckCircle2, Compass, ShieldCheck, Truck } from "lucide-react";
import { useVcg } from "@/context/VcgContext";

export default function AboutPage() {
  const { designVersion } = useVcg();
  const isA = designVersion === "A";

  return (
    <div className={isA ? "bg-white py-14 text-slate-900" : "bg-[#f4f7fb] py-14 text-slate-900"}>
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold tracking-[0.22em] text-blue-700 uppercase">
              About VCG Printing
            </span>
            <h1
              className={`mt-2 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl ${
                isA ? "font-display-a uppercase" : "font-display-b"
              }`}
            >
              Commercial Sign Engineering Built for Local &amp; National Scale
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              VCG Printing combines structural signage fabrication, large-format fleet graphics, and
              disciplined project management. Whether outfitting a single retail storefront or
              coordinating a 30-location commercial rollout, we control quality from shop drawing to
              final crane installation.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
              <div className="relative h-64 w-full overflow-hidden rounded-lg">
                <Image
                  src="/images/dimensional-letters.jpg"
                  alt="VCG Printing Architectural Lobby Signage"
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
              title: "UL 48 Certified Shop",
              desc: "Every illuminated channel, monument, and pylon cabinet is built to national electrical standards.",
            },
            {
              icon: Compass,
              title: "Permits & Engineering",
              desc: "City code checks, landlord sign criteria packages, and PE-stamped structural drawings.",
            },
            {
              icon: Truck,
              title: "Nationwide Fleet & Shipping",
              desc: "Dedicated crating and vetted regional installation partners across all 50 states.",
            },
            {
              icon: Award,
              title: "Royal Blue & Silver Precision",
              desc: "Automotive-grade polyurethane coatings and 3M cast vinyl built for long-term exposure.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-slate-950">{item.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-xl border border-slate-200 bg-white p-8 shadow-xs">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="flex items-center gap-2 text-xl font-bold text-slate-950">
                <Building2 className="h-5 w-5 text-blue-700" />
                Industries We Serve
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {[
                  "Commercial Real Estate & Multi-Tenant Retail Plazas",
                  "Healthcare Campuses, Clinics & Dental Groups",
                  "Logistics, Warehousing & Fleet Service Contractors",
                  "Hospitality, Restaurants & Multi-Unit Franchises",
                  "Corporate Offices, Financial Institutions & Law Firms",
                ].map((ind) => (
                  <li key={ind} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-700" />
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-xl bg-gradient-to-br from-[#0f172a] to-[#1e3a8a] p-6 text-white">
              <div>
                <div className="text-xs font-bold tracking-widest text-blue-300 uppercase">
                  Start Your Project Today
                </div>
                <h3 className="mt-2 text-2xl font-extrabold">
                  Visualize Your Sign in 60 Seconds
                </h3>
                <p className="mt-2 text-sm text-blue-100">
                  Use our browser-based 2D customizer to preview your logo, calculate a budget
                  estimate, and lock your queue slot.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/customizer"
                  className="rounded bg-white px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-blue-50"
                >
                  Open Sign Customizer
                </Link>
                <Link
                  href="/gallery"
                  className="rounded border border-white/40 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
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
