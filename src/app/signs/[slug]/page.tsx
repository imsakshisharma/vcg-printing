"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Paintbrush,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { useVcg } from "@/context/VcgContext";
import { COMPANY_INFO, SIGN_TYPES } from "@/lib/vcg-data";
import { ProjectVisual } from "@/components/ProjectVisual";

export default function SignDetailPage() {
  const params = useParams<{ slug: string }>();
  const { designVersion, projects, pricing } = useVcg();
  const isA = designVersion === "A";

  const sign = SIGN_TYPES.find((s) => s.slug === params.slug);

  if (!sign) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-950">Sign Category Not Found</h1>
        <Link href="/signs" className="mt-4 inline-block text-blue-700 underline">
          Return to All Sign Types
        </Link>
      </div>
    );
  }

  const relatedProjects = projects.filter((p) => p.category === sign.slug);
  const currentRate = pricing.rates[sign.slug];

  return (
    <div className={isA ? "bg-white text-slate-900" : "bg-[#f4f7fb] text-slate-900"}>
      {/* Photographic Hero Header */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-900 text-white">
        <Image
          src={sign.imageUrl}
          alt={sign.name}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/75 to-slate-950/35" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 sm:px-10">
          <Link
            href="/signs"
            className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-blue-300 uppercase hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Commercial Sign Types
          </Link>

          <div className="mt-5 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="rounded bg-blue-600 px-3 py-1 text-[11px] font-bold tracking-widest text-white uppercase">
                {COMPANY_INFO.name} | {sign.group}
              </span>
              <h1
                className={`mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl ${isA ? "font-display-a uppercase" : "font-display-b"
                  }`}
              >
                {sign.name}
              </h1>
              <p className="mt-2 text-lg font-medium text-blue-200">{sign.tagline}</p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                {sign.overview}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/customizer?type=${sign.slug}`}
                  className="inline-flex items-center gap-2 rounded bg-blue-600 px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase shadow-lg transition hover:bg-blue-500"
                >
                  <Paintbrush className="h-4 w-4" />
                  Launch {sign.shortName} Customizer
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded border border-white/60 bg-white/10 px-5 py-3.5 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-xs transition hover:bg-white hover:text-slate-950"
                >
                  Request Multi-Site Bid
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl">
                <div className="text-xs font-bold tracking-widest text-blue-700 uppercase">
                  Preliminary Pricing Formula
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-950">
                    ${currentRate.basePrice.toLocaleString()}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    base + ${currentRate.ratePerSqFt}/sq ft
                  </span>
                </div>
                <div className="mt-4 space-y-2.5 border-t border-slate-200 pt-4 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-blue-700" />
                    Lead Time: {sign.leadTime}
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-blue-700" />
                    Queue Deposit Lock: ${pricing.depositAmount} USD
                  </div>
                  <div className="flex items-center gap-2">
                    <Wrench className="h-4 w-4 text-blue-700" />
                    {COMPANY_INFO.windRating} Wind Specs &amp; Global Crating
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specs & Applications */}
      <section className="mx-auto max-w-6xl px-6 py-14 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-slate-950">
              Engineering &amp; Fabrication Specifications
            </h2>
            <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xs">
              <table className="w-full text-left text-sm">
                <tbody>
                  {sign.specs.map((spec, idx) => (
                    <tr
                      key={spec.label}
                      className={idx !== sign.specs.length - 1 ? "border-b border-slate-200" : ""}
                    >
                      <th className="w-48 bg-slate-50 px-5 py-3.5 text-xs font-bold tracking-wider text-blue-800 uppercase">
                        {spec.label}
                      </th>
                      <td className="px-5 py-3.5 text-slate-700">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold text-slate-950">Ideal Commercial Applications</h2>
            <div className="mt-5 space-y-3 rounded-lg border border-slate-200 bg-white p-6 shadow-xs">
              {sign.applications.map((app) => (
                <div key={app} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                  <span className="text-sm font-medium text-slate-800">{app}</span>
                </div>
              ))}
              <div className="mt-6 rounded border border-blue-200 bg-blue-50 p-4 text-xs text-blue-900">
                <strong>Project Support:</strong> Includes stamped structural drawings, permit
                packet coordination, and regional installation scheduling.
              </div>
            </div>
          </div>
        </div>

        {/* Related Portfolio Installations */}
        {relatedProjects.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-950">
                Completed {sign.name} Projects
              </h2>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline"
              >
                View Full Gallery <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {relatedProjects.map((project) => (
                <div
                  key={project.id}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <ProjectVisual project={project} className="h-56 w-full" />
                  <div className="p-5">
                    <div className="text-xs font-bold text-blue-700">{project.location}</div>
                    <h3 className="mt-1 text-lg font-bold text-slate-950">{project.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{project.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
