"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Layers,
  MapPin,
  Paintbrush,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { useVcg } from "@/context/VcgContext";
import { SIGN_TYPES } from "@/lib/vcg-data";
import { ProjectVisual } from "@/components/ProjectVisual";

const VCG_DIFFERENCE_CARDS = [
  {
    title: "Single-Source Shop Control",
    shortDesc: "Design, engineering drawings, permitting, fabrication, and install under one roof.",
    backDetail:
      "You work with one commercial team instead of juggling outside sign designers, metal shops, and local bucket-truck crews from survey to final inspection.",
    metric: "100% In-House Tracking",
  },
  {
    title: "Browser 2D Sign Proofing",
    shortDesc: "Test your logo, text, and finishes instantly with protective VCG watermarking.",
    backDetail:
      "Upload vector or PNG logos, compare Royal Blue and metallic silver colorways, and check dimensions directly in the browser before requesting a formal bid.",
    metric: "Instant Watermarked Proof",
  },
  {
    title: "Local Shop, Multi-State Reach",
    shortDesc: "Built for single retail storefronts and 30-location commercial rollouts.",
    backDetail:
      "From storefront channel letters to 14-van HVAC fleet wraps and highway corridor pylons, our logistics desk coordinates crating and vetted installers.",
    metric: "Local & Multi-Site Install",
  },
  {
    title: "UL 48 Shop Standards",
    shortDesc: "Heavy-gauge aluminum returns, waterproof LEDs, and stamped structural specs.",
    backDetail:
      "Every lit channel set, monument, and pylon cabinet is wired to pass municipal electrical and wind-load inspections without costly rework.",
    metric: "UL 48 & NEC Compliant",
  },
  {
    title: "Clear Deposit Queue",
    shortDesc: "Transparent preliminary pricing paired with a $250 production slot lock.",
    backDetail:
      "Reserve your engineering and proofing slot via Stripe (Cards, Apple Pay, Google Pay), PayPal, or Zelle bank transfer so estimating starts immediately.",
    metric: "Stripe | PayPal | Zelle",
  },
  {
    title: "Dedicated Project Coordinator",
    shortDesc: "Direct logo review, permit packet prep, and formal quote dispatch.",
    backDetail:
      "Once your deposit is logged, a VCG coordinator inspects your uploaded artwork, checks landlord criteria, and delivers a final production quote.",
    metric: "24-48 Hr Proof Review",
  },
];

export default function HomePage() {
  const { designVersion, projects, pricing } = useVcg();
  const isA = designVersion === "A";

  const [activeServiceIdx, setActiveServiceIdx] = useState<number>(0);
  const [bDivisionIdx, setBDivisionIdx] = useState<number>(0);

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const activeBDivision = SIGN_TYPES[bDivisionIdx] || SIGN_TYPES[0];

  /* =========================================================================
     DESIGN A: JONES ARCHITECTURAL (Full-Bleed Hero, Horizontal Expanding
     Accordion, 2x2 Case-Study Grid, 3D Flip-Cards)
     ========================================================================= */
  if (isA) {
    return (
      <div>
        {/* DESIGN A HERO */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-slate-900">
          <Image
            src="/images/hero-signage.jpg"
            alt="VCG Printing Commercial Architectural Channel Letter Signage"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20" />

          <div className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-26">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-xs bg-blue-600 px-3 py-1 text-[11px] font-bold tracking-[0.2em] text-white uppercase shadow-md">
                Local &amp; Nationwide Commercial Signage
              </div>
              <h1 className="font-display-a mt-5 text-4xl leading-[1.03] font-bold tracking-wide text-white uppercase sm:text-6xl">
                Custom Commercial Signage.{" "}
                <span className="text-blue-400">Built to Pass Inspection.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                From UL-listed channel letters and stone-base monuments to 3M commercial fleet wraps,
                VCG Printing handles engineering, proofing, and fabrication with upfront estimate
                tools and queue-reserved scheduling.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/customizer"
                  className="group inline-flex items-center gap-2 rounded-xs bg-blue-600 px-7 py-4 text-sm font-bold tracking-wider text-white uppercase shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-blue-500"
                >
                  <Paintbrush className="h-4 w-4" />
                  Launch 2D Sign Customizer
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/gallery"
                  className="group inline-flex items-center gap-2 rounded-xs border border-white/70 bg-white/10 px-7 py-4 text-sm font-bold tracking-wider text-white uppercase backdrop-blur-xs transition duration-300 hover:bg-white hover:text-slate-950"
                >
                  Explore Completed Work
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          <div className="relative z-10 border-t border-white/15 bg-white/95 backdrop-blur-md">
            <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-slate-200 px-5 sm:grid-cols-4 sm:px-8">
              {[
                { val: "UL 48", label: "Listed LED Fabrication" },
                { val: `$${pricing.depositAmount}`, label: "Queue Reservation Deposit" },
                { val: "130 MPH", label: "Engineered Wind Rating" },
                { val: "14-21 Days", label: "Typical Channel Build" },
              ].map((s) => (
                <div key={s.label} className="px-4 py-5 text-center">
                  <div className="font-display-a text-2xl font-bold text-slate-950">{s.val}</div>
                  <div className="text-xs font-medium text-slate-600">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DESIGN A SECTION 2: HORIZONTAL EXPANDING PHOTO ACCORDION */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-bold tracking-[0.22em] text-blue-700 uppercase">
                  What We Fabricate
                </span>
                <h2 className="font-display-a mt-2 text-3xl font-bold text-slate-950 uppercase sm:text-4xl">
                  Explore Our Commercial Sign Divisions
                </h2>
                <p className="mt-3 text-sm text-slate-600 sm:text-base">
                  Hover any division panel below to expand fabrication details, starting formula
                  rates, and technical specifications.
                </p>
              </div>
              <Link
                href="/signs"
                className="group inline-flex items-center gap-2 text-xs font-bold tracking-wider text-blue-700 uppercase hover:text-blue-900"
              >
                View All 6 Divisions
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-10 hidden lg:block">
              <div className="vcg-service-accordion">
                {SIGN_TYPES.map((sign, idx) => {
                  const isActive = activeServiceIdx === idx;
                  return (
                    <div
                      key={sign.slug}
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      onClick={() => setActiveServiceIdx(idx)}
                      className={`vcg-service-panel ${
                        isActive ? "is-active" : ""
                      } rounded-sm border border-slate-200 bg-slate-900 shadow-md`}
                    >
                      <Image
                        src={sign.imageUrl}
                        alt={sign.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className="object-cover"
                      />
                      <div
                        className={`absolute inset-0 transition-opacity duration-500 ${
                          isActive
                            ? "bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/20"
                            : "bg-gradient-to-t from-slate-950/85 via-slate-950/55 to-slate-950/40"
                        }`}
                      />
                      <div className="relative z-10 flex items-center justify-between p-5">
                        <span className="rounded bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-950 shadow-xs">
                          0{idx + 1} / 0{SIGN_TYPES.length}
                        </span>
                        {isActive && (
                          <span className="rounded bg-blue-600 px-2.5 py-1 text-[11px] font-bold text-white">
                            From ${sign.basePrice.toLocaleString()}
                          </span>
                        )}
                      </div>

                      {!isActive && (
                        <div className="absolute right-4 bottom-6 left-4 z-10">
                          <div className="text-sm font-bold tracking-wider text-white uppercase">
                            {sign.shortName}
                          </div>
                          <div className="mt-1 h-0.5 w-8 bg-blue-500" />
                        </div>
                      )}

                      <div
                        className={`absolute right-0 bottom-0 left-0 z-10 p-7 transition-all duration-500 ${
                          isActive
                            ? "translate-y-0 opacity-100"
                            : "pointer-events-none translate-y-4 opacity-0"
                        }`}
                      >
                        <div className="mb-3 h-1 w-14 bg-blue-500" />
                        <h3 className="font-display-a text-2xl font-bold tracking-wide text-white uppercase">
                          {sign.name}
                        </h3>
                        <p className="mt-2 line-clamp-3 max-w-md text-sm leading-relaxed text-slate-200">
                          {sign.heroSummary}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-3">
                          <Link
                            href={`/signs/${sign.slug}`}
                            className="group/btn inline-flex items-center gap-1.5 rounded bg-white px-4 py-2 text-xs font-bold tracking-wider text-slate-950 uppercase transition hover:bg-blue-50"
                          >
                            View {sign.shortName} Specs
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
                          </Link>
                          <Link
                            href={`/customizer?type=${sign.slug}`}
                            className="inline-flex items-center gap-1.5 rounded bg-blue-600 px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-blue-500"
                          >
                            Customize Sign
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:hidden">
              {SIGN_TYPES.map((sign) => (
                <Link
                  key={sign.slug}
                  href={`/signs/${sign.slug}`}
                  className="group overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={sign.imageUrl}
                      alt={sign.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded bg-blue-700 px-2.5 py-1 text-[11px] font-bold text-white">
                      From ${sign.basePrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-slate-950">{sign.name}</h3>
                    <p className="mt-1.5 text-xs text-slate-600">{sign.heroSummary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* DESIGN A SECTION 3: 2x2 ARCHITECTURAL CASE STUDY GRID */}
        <section className="border-y border-slate-200 bg-[#f4f7fb] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-bold tracking-[0.22em] text-blue-700 uppercase">
                  Our Work
                </span>
                <h2 className="font-display-a mt-2 text-3xl font-bold text-slate-950 uppercase sm:text-4xl">
                  Recent Commercial Installations
                </h2>
              </div>
              <Link
                href="/gallery"
                className="group inline-flex items-center gap-2 rounded-xs bg-slate-950 px-5 py-3 text-xs font-bold tracking-wider text-white uppercase transition duration-300 hover:bg-blue-700"
              >
                View Full Categorized Gallery
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-10 grid gap-7 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-500/60 hover:shadow-xl"
                >
                  <Link href="/gallery" className="block">
                    <ProjectVisual project={project} className="h-64 w-full" />
                  </Link>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="rounded bg-blue-50 px-2.5 py-1 font-bold text-blue-700">
                        {project.categoryLabel}
                      </span>
                      <span className="font-medium text-slate-500">
                        <MapPin className="mr-1 inline h-3.5 w-3.5 text-blue-600" />
                        {project.location}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-slate-950 transition-colors group-hover:text-blue-700">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.summary}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold">
                      <Link
                        href="/gallery"
                        className="inline-flex items-center gap-1.5 text-slate-900 group-hover:text-blue-700"
                      >
                        Inspect Project Specs
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </Link>
                      <Link
                        href={`/customizer?type=${project.category}`}
                        className="text-blue-700 hover:underline"
                      >
                        Customize Similar
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DESIGN A SECTION 4: 3D FLIP-CARDS */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold tracking-[0.22em] text-blue-700 uppercase">
                The VCG Standard
              </span>
              <h2 className="font-display-a mt-2 text-3xl font-bold text-slate-950 uppercase sm:text-4xl">
                Built From Shop Drawing to Final Bolt
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                Select or hover any capability card to review how VCG Printing keeps timelines,
                permits, and fabrication specs predictable.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {VCG_DIFFERENCE_CARDS.map((card, i) => (
                <div key={card.title} className="vcg-flip-card" tabIndex={0}>
                  <div className="vcg-flip-inner">
                    <div className="vcg-flip-face flex flex-col justify-between rounded-sm border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-7 shadow-xs">
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-blue-50 text-sm font-black text-blue-700">
                          0{i + 1}
                        </span>
                        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                          {card.metric}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-950">{card.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {card.shortDesc}
                        </p>
                      </div>
                      <div className="h-1 w-12 bg-blue-700" />
                    </div>

                    <div className="vcg-flip-face vcg-flip-back flex flex-col justify-between rounded-sm bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#1d4ed8] p-7 text-white shadow-xl">
                      <div className="inline-flex w-fit rounded bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wider uppercase">
                        {card.metric}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{card.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-blue-100">
                          {card.backDetail}
                        </p>
                      </div>
                      <Link
                        href="/customizer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-white uppercase hover:underline"
                      >
                        Calculate Preliminary Price <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DESIGN A SECTION 5: 3-STEP WORKFLOW & MONUMENT CTA */}
        <section className="border-t border-slate-200 bg-[#f4f7fb] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold tracking-[0.22em] text-blue-700 uppercase">
                How Orders Move Forward
              </span>
              <h2 className="font-display-a mt-2 text-3xl font-bold text-slate-950 uppercase sm:text-4xl">
                From Browser Proof to Fabrication Queue
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: Paintbrush,
                  step: "01. Customize & Watermarked Proof",
                  desc: "Choose your sign type, enter business copy, select Royal Blue or metallic silver finishes, and upload your logo for a watermarked 2D proof.",
                },
                {
                  icon: Calculator,
                  step: "02. Dynamic Budget Estimate",
                  desc: "Adjust dimensions and LED lighting specs to view a live preliminary price range calculated transparently in your browser.",
                },
                {
                  icon: Zap,
                  step: `03. Lock Slot ($${pricing.depositAmount} Deposit)`,
                  desc: "Reserve your fabrication slot via Stripe (Card, Apple Pay, Google Pay), PayPal, or Zelle bank transfer so our team prepares formal quotes and permits.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="group rounded-sm border border-slate-200 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-600/50 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-blue-50 text-blue-700 transition-colors duration-300 group-hover:bg-blue-700 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-slate-950">{item.step}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="relative mt-14 overflow-hidden rounded-sm border border-slate-200 bg-slate-900 p-8 text-white shadow-xl sm:p-12">
              <Image
                src="/images/monument-sign.jpg"
                alt="VCG Printing Monument Sign Installation"
                fill
                sizes="100vw"
                className="object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-blue-950/60" />

              <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-lg">
                  <span className="text-xs font-bold tracking-[0.2em] text-blue-400 uppercase">
                    Start Your Sign Order
                  </span>
                  <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                    Preview Your Commercial Sign &amp; Reserve Your Slot Today
                  </h2>
                  <p className="mt-2 text-sm text-slate-200">
                    Open the browser 2D Sign Customizer or request a multi-location commercial bid.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-nowrap">
                  <Link
                    href="/customizer"
                    className="inline-flex items-center justify-center gap-2 rounded-xs bg-blue-600 px-5 py-3.5 text-xs font-bold tracking-wider whitespace-nowrap text-white uppercase shadow-lg transition hover:bg-blue-500"
                  >
                    <Layers className="h-4 w-4" />
                    Open Sign Customizer
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-xs border border-white/60 bg-white/10 px-5 py-3.5 text-xs font-bold tracking-wider whitespace-nowrap text-white uppercase backdrop-blur-xs transition hover:bg-white hover:text-slate-950"
                  >
                    Request Custom Bid
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* =========================================================================
     DESIGN B: EXECUTIVE SILVER
     ========================================================================= */
  return (
    <div>
      {/* DESIGN B SECTION 1: ASYMMETRIC BENTO PHOTOGRAPHY HERO */}
      <section className="border-b border-slate-200 bg-white py-12 sm:py-18">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-800">
                <Sparkles className="h-3.5 w-3.5 text-blue-700" />
                National &amp; Local Sign Fabrication
              </div>
              <h1 className="font-display-b mt-4 text-4xl leading-[1.08] font-extrabold text-slate-950 sm:text-5xl">
                Commercial Signage.{" "}
                <span className="text-blue-700">Engineered to Last.</span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Design your custom sign online, preview it with a watermarked proof, and lock your
                fabrication queue slot for ${pricing.depositAmount}.
              </p>

              <div className="mt-6">
                <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  Jump Straight to a Sign Customizer:
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {SIGN_TYPES.slice(0, 5).map((st) => (
                    <Link
                      key={st.slug}
                      href={`/customizer?type=${st.slug}`}
                      className="rounded-full border border-slate-200 bg-[#eef3f8] px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-blue-600 hover:bg-blue-700 hover:text-white"
                    >
                      {st.shortName}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/customizer"
                  className="group inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-lg"
                >
                  <Paintbrush className="h-4 w-4" />
                  Launch Sign Customizer
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-900 transition hover:border-slate-950"
                >
                  View Portfolio
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 lg:col-span-7">
              <div className="group relative col-span-12 h-72 overflow-hidden rounded-2xl border border-slate-200 shadow-md sm:col-span-7 sm:h-96">
                <Image
                  src="/images/hero-signage.jpg"
                  alt="Corporate Channel Letters"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 text-white">
                  <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] font-bold uppercase">
                    UL 48 Certified
                  </span>
                  <div className="mt-1.5 text-lg font-bold">
                    Architectural Channel &amp; Pylon Signs
                  </div>
                </div>
              </div>

              <div className="col-span-12 flex flex-col gap-4 sm:col-span-5">
                <div className="group relative h-44 flex-1 overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                  <Image
                    src="/images/monument-sign.jpg"
                    alt="Monument Signs"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3.5 text-xs font-bold text-white">
                    Architectural Monuments
                  </div>
                </div>
                <div className="group relative h-44 flex-1 overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                  <Image
                    src="/images/fleet-wrap.jpg"
                    alt="Commercial Fleet Wraps"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3.5 text-xs font-bold text-white">
                    3M Commercial Fleet Wraps
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN B SECTION 2: INTERACTIVE DIVISION SELECTOR + LARGE LIVE STAGE */}
      <section className="bg-[#eef3f8] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-blue-700 uppercase">
                Interactive Capabilities Explorer
              </span>
              <h2 className="font-display-b mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Hover or Select Any Sign Division
              </h2>
            </div>
            <Link
              href="/signs"
              className="text-xs font-bold tracking-wider text-blue-700 uppercase hover:underline"
            >
              Compare All 6 Divisions -&gt;
            </Link>
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-5">
              {SIGN_TYPES.map((st, idx) => {
                const selected = idx === bDivisionIdx;
                return (
                  <button
                    key={st.slug}
                    type="button"
                    onMouseEnter={() => setBDivisionIdx(idx)}
                    onClick={() => setBDivisionIdx(idx)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-4 text-left transition-all duration-300 ${
                      selected
                        ? "translate-x-1.5 border-blue-700 bg-white shadow-md ring-1 ring-blue-700/30"
                        : "border-slate-200 bg-white/70 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition ${
                          selected
                            ? "bg-blue-700 text-white"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-slate-950">{st.name}</div>
                        <div className="text-xs text-slate-500">
                          From ${st.basePrice.toLocaleString()} + ${st.ratePerSqFt}/sq ft
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform duration-300 ${
                        selected ? "translate-x-1 text-blue-700" : "text-slate-300"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg lg:col-span-7">
              <div className="relative h-64 overflow-hidden sm:h-80">
                <Image
                  src={activeBDivision.imageUrl}
                  alt={activeBDivision.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute right-6 bottom-5 left-6 flex flex-wrap items-end justify-between gap-3 text-white">
                  <div>
                    <span className="rounded-full bg-blue-600 px-3 py-1 text-[10px] font-bold tracking-wider uppercase">
                      {activeBDivision.leadTime}
                    </span>
                    <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                      {activeBDivision.name}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    {activeBDivision.overview}
                  </p>
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {activeBDivision.specs.slice(0, 4).map((sp) => (
                      <div
                        key={sp.label}
                        className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs"
                      >
                        <div className="font-bold text-blue-800">{sp.label}</div>
                        <div className="mt-0.5 truncate text-slate-700">{sp.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                  <Link
                    href={`/signs/${activeBDivision.slug}`}
                    className="text-xs font-bold tracking-wider text-slate-900 uppercase hover:text-blue-700"
                  >
                    Read Full Spec Sheet -&gt;
                  </Link>
                  <Link
                    href={`/customizer?type=${activeBDivision.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-blue-800"
                  >
                    <Paintbrush className="h-3.5 w-3.5" />
                    Customize {activeBDivision.shortName}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN B SECTION 3: SPOTLIGHT PORTFOLIO + HOVER SLIDE-UP OVERLAY CARDS */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-blue-700 uppercase">
                Featured Installations
              </span>
              <h2 className="font-display-b mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Recent Commercial Sign Projects
              </h2>
            </div>
            <Link
              href="/gallery"
              className="rounded-full border border-slate-300 px-5 py-2.5 text-xs font-bold text-slate-900 transition hover:border-blue-700 hover:bg-blue-700 hover:text-white"
            >
              Browse All Projects
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {featuredProjects[0] && (
              <Link
                href="/gallery"
                className="group relative h-80 overflow-hidden rounded-3xl border border-slate-200 shadow-md lg:col-span-6 lg:h-auto lg:min-h-[420px]"
              >
                <Image
                  src={featuredProjects[0].imageUrl}
                  alt={featuredProjects[0].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                <div className="absolute right-6 bottom-6 left-6 text-white transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="rounded-full bg-blue-600 px-3 py-1 text-[11px] font-bold">
                    {featuredProjects[0].categoryLabel} | {featuredProjects[0].location}
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold">{featuredProjects[0].title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-200">
                    {featuredProjects[0].summary}
                  </p>
                </div>
              </Link>
            )}

            <div className="grid gap-4 lg:col-span-6">
              {featuredProjects.slice(1, 4).map((proj) => (
                <Link
                  key={proj.id}
                  href="/gallery"
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#f8fafc] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500 hover:bg-white hover:shadow-lg sm:flex-row"
                >
                  <div className="relative h-40 w-full shrink-0 overflow-hidden sm:h-auto sm:w-48">
                    <Image
                      src={proj.imageUrl}
                      alt={proj.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 192px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-blue-700">
                      <span>{proj.categoryLabel}</span>
                      <span className="text-slate-500">{proj.location}</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-slate-950 group-hover:text-blue-700">
                      {proj.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-600">{proj.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN B SECTION 4: ROYAL BLUE EXECUTIVE AUTHORITY BAND */}
      <section className="bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#1d4ed8] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold tracking-[0.22em] text-blue-200 uppercase">
              Why Businesses Choose VCG Printing
            </span>
            <h2 className="font-display-b mt-2 text-3xl font-extrabold sm:text-4xl">
              Direct Pricing, Code Compliance, and Shop Accountability
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {VCG_DIFFERENCE_CARDS.map((card, i) => (
              <div
                key={card.title}
                className="group flex flex-col justify-between rounded-2xl bg-white p-6 text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-extrabold text-blue-700">
                      0{i + 1}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 group-hover:text-blue-700">
                      {card.metric}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-slate-950">{card.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{card.backDetail}</p>
                </div>
                <div className="mt-5 h-1 w-12 rounded-full bg-slate-200 transition-all duration-300 group-hover:w-full group-hover:bg-blue-700" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESIGN B SECTION 5: CONNECTED 3-STEP TIMELINE + WHITE SPLIT CTA */}
      <section className="bg-[#eef3f8] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="text-center">
            <span className="text-xs font-bold tracking-[0.2em] text-blue-700 uppercase">
              Simple 3-Step Booking
            </span>
            <h2 className="font-display-b mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">
              Your Path From Proof to Installation
            </h2>
          </div>

          <div className="relative mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Paintbrush,
                num: "Step 1",
                title: "Design & Watermark Proof",
                desc: "Enter business text, upload your logo, and generate a 2D watermarked proof in your browser.",
              },
              {
                icon: Calculator,
                num: "Step 2",
                title: "Calculate Preliminary Range",
                desc: "Select dimensions and LED lighting to see an immediate preliminary budget estimate.",
              },
              {
                icon: CheckCircle2,
                num: "Step 3",
                title: `Pay $${pricing.depositAmount} Queue Deposit`,
                desc: "Checkout via Stripe, Apple/Google Pay, PayPal, or Zelle Bank Reference to lock your slot.",
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="group relative rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-blue-600 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-blue-700 px-3 py-1 text-[11px] font-bold text-white">
                      {step.num}
                    </span>
                    <Icon className="h-5 w-5 text-blue-700" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-slate-950">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{step.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 grid items-center overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:grid-cols-12">
            <div className="p-8 sm:p-12 lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-blue-700 uppercase">
                <ShieldCheck className="h-4 w-4" />
                UL 48 Certified | Local &amp; Nationwide Service
              </div>
              <h2 className="font-display-b mt-3 text-3xl font-extrabold text-slate-950">
                Ready to See Your Logo on a Custom Sign?
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                Open the interactive 2D customizer now or send our team your multi-location specs.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-nowrap">
                <Link
                  href="/customizer"
                  className="inline-flex items-center justify-center rounded-full bg-blue-700 px-6 py-3 text-xs font-bold whitespace-nowrap text-white shadow transition hover:bg-blue-800"
                >
                  Open 2D Customizer
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-xs font-bold whitespace-nowrap text-slate-900 transition hover:border-slate-950"
                >
                  Request Custom Bid
                </Link>
              </div>
            </div>
            <div className="relative h-64 lg:col-span-5 lg:h-full lg:min-h-[280px]">
              <Image
                src="/images/dimensional-letters.jpg"
                alt="Dimensional Lobby Letters"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
