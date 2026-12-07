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
import { COMPANY_INFO, SIGN_TYPES } from "@/lib/vcg-data";
import { ProjectVisual } from "@/components/ProjectVisual";
import { CategoryCarousel } from "@/components/CategoryCarousel";

const HERO_ACCORDION_SLUGS = [
  "channel-letters",
  "led-digital-signage",
  "monument-signs",
  "yacht-signs",
  "fleet-wraps",
  "custom-fabrication-welding",
];

const VCG_DIFFERENCE_CARDS = [
  {
    title: "170+ MPH Hurricane Rated",
    shortDesc: "Structural engineering, steel welding, and HVHZ wind-load permitting in-house.",
    backDetail:
      "Every storefront channel set, billboard, monument, and pylon built by VCG PRINTING & Signs is engineered to meet 170+ MPH coastal hurricane wind codes.",
    metric: "170+ MPH Wind Spec",
  },
  {
    title: "Browser 2D Sign Proofing",
    shortDesc: "Test logos, colors, and finishes instantly with protective VCG watermarking.",
    backDetail:
      "Upload vector or PNG logos, test brushed chrome and Royal Blue finishes, and preview dimensions directly in your browser before formal quoting.",
    metric: "Instant Watermarked Proof",
  },
  {
    title: "International One-Stop Shop",
    shortDesc: "Concept design, fabrication, export crating, and worldwide shipping under one roof.",
    backDetail:
      "From local South Florida storefronts to Caribbean resorts, marine yacht refits, and multi-state rollouts, we design, weld, print, crate, and ship globally.",
    metric: "Local to Worldwide",
  },
  {
    title: "UL 48 & 316 Marine Craft",
    shortDesc: "Heavy-gauge aluminum, waterproof LEDs, and saltwater-grade 316 stainless steel.",
    backDetail:
      "Whether wiring commercial LED digital billboards or 24V backlit yacht nameboards, our shop builds to pass municipal and marine inspections cleanly.",
    metric: "UL 48 & 316 Marine",
  },
  {
    title: "Clear Deposit Queue",
    shortDesc: "Dynamic preliminary pricing paired with a $250 production queue reservation.",
    backDetail:
      "Lock your estimating and proofing slot via Stripe (Cards, Apple Pay, Google Pay), PayPal, or Zelle bank transfer so production planning starts fast.",
    metric: "Stripe | PayPal | Zelle",
  },
  {
    title: "Signs, Wraps & Apparel",
    shortDesc: "Signs, boat wraps, auto dealerships, embroidery, screen printing, and welding.",
    backDetail:
      "Keep your entire brand consistent: storefront signs, service fleet wraps, custom welded frames, banners, yard signs, and embroidered crew uniforms.",
    metric: "Full-Scale Shop",
  },
];

export default function HomePage() {
  const { designVersion, projects, pricing } = useVcg();
  const isA = designVersion === "A";

  const [activeServiceIdx, setActiveServiceIdx] = useState<number>(0);
  const [bDivisionIdx, setBDivisionIdx] = useState<number>(0);

  const accordionSigns = SIGN_TYPES.filter((s) => HERO_ACCORDION_SLUGS.includes(s.slug));
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const activeBDivision = SIGN_TYPES[bDivisionIdx] || SIGN_TYPES[0];

  /* =========================================================================
     DESIGN A: CHROME ARCHITECTURAL (Client Preferred Layout + Brushed Chrome)
     ========================================================================= */
  if (isA) {
    return (
      <div>
        {/* DESIGN A HERO */}
        <section className="relative overflow-hidden border-b border-slate-300 bg-slate-950">
          <Image
            src="/images/hero-signage.jpg"
            alt="VCG PRINTING & Signs Commercial Architectural Signage"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/70 to-slate-950/25" />

          <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 sm:px-10 lg:py-24">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-xs border border-slate-300/40 bg-black/70 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-white uppercase shadow-md backdrop-blur-xs">
                <span className="h-2 w-2 rounded-full bg-orange-500" />
                {COMPANY_INFO.name} | {COMPANY_INFO.windRating} Wind Rated
              </div>
              <h1 className="font-display-a mt-5 text-4xl leading-[1.03] font-bold tracking-wide text-white uppercase sm:text-6xl">
                Custom Signs, Wraps &amp; LED{" "}
                <span className="bg-gradient-to-r from-slate-100 via-blue-300 to-slate-200 bg-clip-text text-transparent">
                  Built With Chrome Precision.
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                From UL-listed channel and reverse channel letters, LED digital billboards, and
                170+ MPH monuments to boat wraps, yacht signs, apparel, and custom welding, VCG
                PRINTING &amp; Signs is your one-stop shop locally and worldwide.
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
                  className="group bg-chrome-button inline-flex items-center gap-2 rounded-xs border border-slate-300 px-7 py-4 text-sm font-bold tracking-wider text-slate-950 uppercase transition duration-300 hover:-translate-y-0.5"
                >
                  Explore Completed Work
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* Brushed Chrome Stat Bar (Centered) */}
          <div className="bg-chrome-strip relative z-10 border-t border-slate-300">
            <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-slate-300/80 px-6 sm:grid-cols-4 sm:px-10">
              {[
                { val: "UL 48", label: "Listed LED & Neon Shop" },
                { val: `$${pricing.depositAmount}`, label: "Queue Reservation Deposit" },
                { val: "170+ MPH", label: "Engineered Wind Rating" },
                { val: "25 Categories", label: "Signs, Wraps, Apparel & Welding" },
              ].map((s) => (
                <div key={s.label} className="px-4 py-5 text-center">
                  <div className="font-display-a text-2xl font-bold text-slate-950">{s.val}</div>
                  <div className="text-xs font-semibold text-slate-700">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DESIGN A SECTION 2: HORIZONTAL EXPANDING PHOTO ACCORDION + ALL 19 CATEGORIES */}
        <section className="bg-white py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-bold tracking-[0.22em] text-orange-600 uppercase">
                  What VCG PRINTING &amp; Signs Fabricates
                </span>
                <h2 className="font-display-a mt-2 text-3xl font-bold text-slate-950 uppercase sm:text-4xl">
                  Core Fabrication, Marine &amp; Digital Divisions
                </h2>
                <p className="mt-3 text-sm text-slate-600 sm:text-base">
                  Hover any flagship panel below or browse all 25 sign, wrap, marine, apparel, and
                  fabrication categories in the photo carousel.
                </p>
              </div>
              <Link
                href="/signs"
                className="group inline-flex items-center gap-2 text-xs font-bold tracking-wider text-blue-700 uppercase hover:text-blue-900"
              >
                Explore All 25 Categories
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-10 hidden lg:block">
              <div className="vcg-service-accordion">
                {accordionSigns.map((sign, idx) => {
                  const isActive = activeServiceIdx === idx;
                  return (
                    <div
                      key={sign.slug}
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      onClick={() => setActiveServiceIdx(idx)}
                      className={`vcg-service-panel ${
                        isActive ? "is-active" : ""
                      } rounded-sm border border-slate-300 bg-slate-900 shadow-md`}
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
                            ? "bg-gradient-to-t from-slate-950/92 via-slate-950/45 to-slate-950/20"
                            : "bg-gradient-to-t from-slate-950/85 via-slate-950/55 to-slate-950/40"
                        }`}
                      />
                      <div className="relative z-10 flex items-center justify-between p-5">
                        <span className="bg-chrome-button rounded px-2.5 py-1 text-[11px] font-bold text-slate-950">
                          0{idx + 1} / 0{accordionSigns.length}
                        </span>
                        {isActive && (
                          <span className="rounded bg-blue-600 px-2.5 py-1 text-[11px] font-bold text-white shadow">
                            From ${sign.basePrice.toLocaleString()}
                          </span>
                        )}
                      </div>

                      {!isActive && (
                        <div className="absolute right-4 bottom-6 left-4 z-10">
                          <div className="text-sm font-bold tracking-wider text-white uppercase">
                            {sign.shortName}
                          </div>
                          <div className="mt-1 h-0.5 w-8 bg-orange-500" />
                        </div>
                      )}

                      <div
                        className={`absolute right-0 bottom-0 left-0 z-10 p-7 transition-all duration-500 ${
                          isActive
                            ? "translate-y-0 opacity-100"
                            : "pointer-events-none translate-y-4 opacity-0"
                        }`}
                      >
                        <div className="mb-3 h-1 w-16 bg-gradient-to-r from-blue-500 to-orange-500" />
                        <h3 className="font-display-a text-2xl font-bold tracking-wide text-white uppercase">
                          {sign.name}
                        </h3>
                        <p className="mt-2 line-clamp-3 max-w-md text-sm leading-relaxed text-slate-200">
                          {sign.heroSummary}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-3">
                          <Link
                            href={`/signs/${sign.slug}`}
                            className="group/btn bg-chrome-button inline-flex items-center gap-1.5 rounded px-4 py-2 text-xs font-bold tracking-wider text-slate-950 uppercase transition"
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
              {accordionSigns.map((sign) => (
                <Link
                  key={sign.slug}
                  href={`/signs/${sign.slug}`}
                  className="bg-chrome-bezel group overflow-hidden rounded-sm"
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

            {/* Photographic Category Carousel (Replaces Plain Pill Directory) */}
            <div className="mt-14">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <span className="text-xs font-bold tracking-[0.2em] text-blue-700 uppercase">
                    Browse Every Service
                  </span>
                  <h3 className="font-display-a mt-1 text-2xl font-bold text-slate-950 uppercase sm:text-3xl">
                    All Sign, Print, Marine &amp; Welding Categories
                  </h3>
                </div>
              </div>
              <CategoryCarousel />
            </div>
          </div>
        </section>

        {/* DESIGN A SECTION 3: 2x2 ARCHITECTURAL CASE STUDY GRID */}
        <section className="bg-chrome-strip border-y border-slate-300 py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-bold tracking-[0.22em] text-orange-600 uppercase">
                  Our Work
                </span>
                <h2 className="font-display-a mt-2 text-3xl font-bold text-slate-950 uppercase sm:text-4xl">
                  Recent Fleet, Marine &amp; Commercial Installations
                </h2>
              </div>
              <Link
                href="/gallery"
                className="group inline-flex items-center gap-2 rounded-xs bg-slate-950 px-5 py-3 text-xs font-bold tracking-wider text-white uppercase shadow transition duration-300 hover:bg-blue-700"
              >
                View Full Categorized Gallery
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-10 grid gap-7 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-chrome-bezel group overflow-hidden rounded-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-600 hover:shadow-xl"
                >
                  <Link href="/gallery" className="block">
                    <ProjectVisual project={project} className="h-64 w-full" />
                  </Link>
                  <div className="bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="rounded bg-blue-50 px-2.5 py-1 font-bold text-blue-700 ring-1 ring-blue-200">
                        {project.categoryLabel}
                      </span>
                      <span className="font-medium text-slate-500">
                        <MapPin className="mr-1 inline h-3.5 w-3.5 text-orange-600" />
                        {project.location}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-slate-950 transition-colors group-hover:text-blue-700">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.summary}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4 text-xs font-bold">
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

        {/* DESIGN A SECTION 4: 3D CHROME FLIP-CARDS */}
        <section className="bg-white py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold tracking-[0.22em] text-orange-600 uppercase">
                {COMPANY_INFO.motto}
              </span>
              <h2 className="font-display-a mt-2 text-3xl font-bold text-slate-950 uppercase sm:text-4xl">
                Built From Shop Drawing to Final Bolt
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                Select or hover any capability card to review how {COMPANY_INFO.name} keeps wind
                permits, chrome finishes, and shipping predictable.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {VCG_DIFFERENCE_CARDS.map((card, i) => (
                <div key={card.title} className="vcg-flip-card" tabIndex={0}>
                  <div className="vcg-flip-inner">
                    <div className="vcg-flip-face bg-chrome-bezel flex flex-col justify-between rounded-sm p-7">
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-slate-950 text-sm font-black text-white shadow">
                          0{i + 1}
                        </span>
                        <span className="text-[11px] font-bold tracking-wider text-blue-700 uppercase">
                          {card.metric}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-950">{card.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {card.shortDesc}
                        </p>
                      </div>
                      <div className="h-1 w-14 bg-gradient-to-r from-blue-700 to-orange-500" />
                    </div>

                    <div className="vcg-flip-face vcg-flip-back bg-chrome-dark flex flex-col justify-between rounded-sm p-7 text-white shadow-xl">
                      <div className="inline-flex w-fit rounded bg-blue-600 px-3 py-1 text-[11px] font-bold tracking-wider uppercase">
                        {card.metric}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{card.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-200">
                          {card.backDetail}
                        </p>
                      </div>
                      <Link
                        href="/customizer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-orange-400 uppercase hover:underline"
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

        {/* DESIGN A SECTION 5: 3-STEP WORKFLOW & CHROME SIGN CTA */}
        <section className="border-t border-slate-300 bg-[#f1f5f9] py-16 sm:py-22">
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
                  desc: "Choose your sign or wrap type, enter business copy, select Chrome Silver or Royal Blue finishes, and upload your logo.",
                },
                {
                  icon: Calculator,
                  step: "02. Dynamic Budget Estimate",
                  desc: "Adjust dimensions and LED lighting specs to view a live preliminary price range calculated transparently in your browser.",
                },
                {
                  icon: Zap,
                  step: `03. Lock Slot ($${pricing.depositAmount} Deposit)`,
                  desc: "Reserve your fabrication slot via Stripe (Card, Apple Pay, Google Pay), PayPal, or Zelle bank transfer so estimating starts fast.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="bg-chrome-bezel group rounded-sm p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-600 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-slate-950 text-white transition-colors duration-300 group-hover:bg-blue-700">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-slate-950">{item.step}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="relative mt-14 overflow-hidden rounded-sm border-2 border-slate-300 bg-slate-950 p-8 text-white shadow-2xl sm:p-12">
              <Image
                src="/images/vcg-chrome-sign.png"
                alt="VCG PRINTING & Signs Illuminated Chrome Sign"
                fill
                sizes="100vw"
                className="object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-blue-950/70" />

              <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-lg">
                  <span className="text-xs font-bold tracking-[0.2em] text-orange-400 uppercase">
                    {COMPANY_INFO.tagline}
                  </span>
                  <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                    Preview Your Custom Sign &amp; Reserve Your Slot Today
                  </h2>
                  <p className="mt-2 text-sm text-slate-200">
                    Open the browser 2D Sign Customizer or request a commercial, marine, apparel, or
                    international bid.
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
                    className="bg-chrome-button inline-flex items-center justify-center gap-2 rounded-xs border border-slate-300 px-5 py-3.5 text-xs font-bold tracking-wider whitespace-nowrap text-slate-950 uppercase transition"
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
     DESIGN B: EXECUTIVE CHROME SILVER
     ========================================================================= */
  return (
    <div>
      {/* DESIGN B SECTION 1: ASYMMETRIC BENTO PHOTOGRAPHY HERO */}
      <section className="border-b border-slate-300 bg-white py-12 sm:py-18">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="bg-chrome-button inline-flex items-center gap-2 rounded-full border border-slate-300 px-3.5 py-1 text-xs font-bold text-slate-900">
                <Sparkles className="h-3.5 w-3.5 text-orange-600" />
                {COMPANY_INFO.name} | 170+ MPH Rated
              </div>
              <h1 className="font-display-b mt-4 text-4xl leading-[1.08] font-extrabold text-slate-950 sm:text-5xl">
                Signs, Wraps &amp; LED.{" "}
                <span className="text-blue-700">Built to Last.</span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Design your custom sign online, preview it with a watermarked proof, and lock your
                fabrication queue slot for ${pricing.depositAmount}.
              </p>

              <div className="mt-6">
                <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  Jump Straight to a Category:
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {accordionSigns.map((st) => (
                    <Link
                      key={st.slug}
                      href={`/customizer?type=${st.slug}`}
                      className="rounded-full border border-slate-300 bg-[#eef3f8] px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-blue-600 hover:bg-blue-700 hover:text-white"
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
                  className="bg-chrome-button inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3.5 text-sm font-bold text-slate-900 transition hover:border-slate-950"
                >
                  View Portfolio
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 lg:col-span-7">
              <div className="group relative col-span-12 h-72 overflow-hidden rounded-2xl border border-slate-300 shadow-md sm:col-span-7 sm:h-96">
                <Image
                  src="/images/vcg-fleet-truck.png"
                  alt="VCG PRINTING & Signs Fleet Truck Wrap"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 text-white">
                  <span className="rounded-full bg-orange-600 px-2.5 py-0.5 text-[10px] font-bold uppercase">
                    Chrome &amp; Royal Blue
                  </span>
                  <div className="mt-1.5 text-lg font-bold">
                    Fleet Wraps, Auto Dealers &amp; Service Trucks
                  </div>
                </div>
              </div>

              <div className="col-span-12 flex flex-col gap-4 sm:col-span-5">
                <div className="group relative h-44 flex-1 overflow-hidden rounded-2xl border border-slate-300 shadow-md">
                  <Image
                    src="/images/boat-yacht.jpg"
                    alt="Boat Wraps and Yacht Signs"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3.5 text-xs font-bold text-white">
                    Boat Wraps &amp; Yacht Signs
                  </div>
                </div>
                <div className="group relative h-44 flex-1 overflow-hidden rounded-2xl border border-slate-300 shadow-md">
                  <Image
                    src="/images/vcg-chrome-sign.png"
                    alt="Illuminated Chrome Cabinet Signs"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3.5 text-xs font-bold text-white">
                    LED Digital &amp; Neon Chrome Signs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN B SECTION 2: INTERACTIVE DIVISION SELECTOR + LIVE STAGE */}
      <section className="bg-[#eef3f8] py-16 sm:py-22">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-orange-600 uppercase">
                Interactive Capabilities Explorer
              </span>
              <h2 className="font-display-b mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Hover or Select Any Sign &amp; Print Division
              </h2>
            </div>
            <Link
              href="/signs"
              className="text-xs font-bold tracking-wider text-blue-700 uppercase hover:underline"
            >
              Compare All 25 Divisions -&gt;
            </Link>
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
            <div className="max-h-[490px] space-y-2 overflow-y-auto pr-1 lg:col-span-5">
              {SIGN_TYPES.map((st, idx) => {
                const selected = idx === bDivisionIdx;
                return (
                  <button
                    key={st.slug}
                    type="button"
                    onMouseEnter={() => setBDivisionIdx(idx)}
                    onClick={() => setBDivisionIdx(idx)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                      selected
                        ? "border-blue-700 bg-white shadow-md ring-1 ring-blue-700/30"
                        : "border-slate-200 bg-white/75 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition ${
                          selected
                            ? "bg-blue-700 text-white"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-slate-950 sm:text-sm">{st.name}</div>
                        <div className="text-[11px] text-slate-500">
                          From ${st.basePrice.toLocaleString()} + ${st.ratePerSqFt}/sq ft
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        selected ? "translate-x-1 text-blue-700" : "text-slate-300"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-300 bg-white shadow-lg lg:col-span-7">
              <div className="relative h-64 overflow-hidden sm:h-76">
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
                    <span className="rounded-full bg-orange-600 px-3 py-1 text-[10px] font-bold tracking-wider uppercase">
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
                        className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs"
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

      {/* DESIGN B SECTION 3: SPOTLIGHT PORTFOLIO */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-blue-700 uppercase">
                Featured Installations
              </span>
              <h2 className="font-display-b mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Recent Sign, Yacht &amp; Fleet Projects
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
                className="group relative h-80 overflow-hidden rounded-3xl border border-slate-300 shadow-md lg:col-span-6 lg:h-auto lg:min-h-[420px]"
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

      {/* DESIGN B SECTION 4: ROYAL BLUE + CHROME AUTHORITY BAND */}
      <section className="bg-gradient-to-br from-[#080d17] via-[#172554] to-[#1d4ed8] py-16 text-white sm:py-22">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold tracking-[0.22em] text-orange-400 uppercase">
              Why Businesses Choose {COMPANY_INFO.name}
            </span>
            <h2 className="font-display-b mt-2 text-3xl font-extrabold sm:text-4xl">
              170+ MPH Engineering, Chrome Finishes &amp; Global Shipping
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {VCG_DIFFERENCE_CARDS.map((card, i) => (
              <div
                key={card.title}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-extrabold text-white">
                      0{i + 1}
                    </span>
                    <span className="text-[11px] font-bold text-blue-700">{card.metric}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-slate-950">{card.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{card.backDetail}</p>
                </div>
                <div className="mt-5 h-1 w-12 rounded-full bg-slate-200 transition-all duration-300 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-blue-700 group-hover:to-orange-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESIGN B SECTION 5: CONNECTED 3-STEP TIMELINE + WHITE SPLIT CTA */}
      <section className="bg-[#eef3f8] py-16 sm:py-22">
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
                  className="group relative rounded-2xl border border-slate-300 bg-white p-7 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-blue-600 hover:shadow-md"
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

          <div className="mt-14 grid items-center overflow-hidden rounded-3xl border border-slate-300 bg-white shadow-xl lg:grid-cols-12">
            <div className="p-8 sm:p-12 lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-blue-700 uppercase">
                <ShieldCheck className="h-4 w-4 text-orange-600" />
                UL 48 Certified | {COMPANY_INFO.windRating} Wind Rated
              </div>
              <h2 className="font-display-b mt-3 text-3xl font-extrabold text-slate-950">
                Ready to See Your Logo on a Custom Sign?
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                Open the interactive 2D customizer now or send our team your sign, marine, or
                apparel specs.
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
                  className="bg-chrome-button inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-xs font-bold whitespace-nowrap text-slate-900 transition hover:border-slate-950"
                >
                  Request Custom Bid
                </Link>
              </div>
            </div>
            <div className="relative h-64 lg:col-span-5 lg:h-full lg:min-h-[280px]">
              <Image
                src="/images/vcg-chrome-sign.png"
                alt="VCG PRINTING & Signs Illuminated Chrome Sign"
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
