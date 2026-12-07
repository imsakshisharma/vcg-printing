"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Paintbrush, ShieldCheck, X } from "lucide-react";
import { useVcg } from "@/context/VcgContext";
import { COMPANY_INFO, DivisionGroup, SIGN_TYPES } from "@/lib/vcg-data";

const DIVISION_GROUPS: DivisionGroup[] = [
  "Signs & Architectural",
  "Marine & Automotive",
  "Print, Retail & Apparel",
  "Service, Welding & Global",
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const { designVersion, setDesignVersion, pricing } = useVcg();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isA = designVersion === "A";

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/signs", label: "Sign & Print Types", hasDropdown: true },
    { href: "/gallery", label: "Project Gallery" },
    { href: "/customizer", label: "Sign Customizer" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div
      className={
        isA
          ? "min-h-screen overflow-x-clip bg-white text-slate-900 selection:bg-blue-700 selection:text-white"
          : "min-h-screen overflow-x-clip bg-[#eef3f8] text-slate-900 selection:bg-blue-700 selection:text-white"
      }
    >
      {/* Topbar: Design A vs Design B Toggle + Quick Shop Contact */}
      <div className="sticky top-0 z-50 border-b border-slate-700/80 bg-[#080d17] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-1.5 sm:px-10">
          <div className="hidden text-[11px] font-medium text-slate-300 md:block">
            {COMPANY_INFO.address} | <span className="text-orange-400">{COMPANY_INFO.phone}</span>
          </div>
          <div className="mx-auto inline-flex items-center rounded-md border border-slate-600 bg-slate-900 p-0.5 text-xs md:mx-0">
            <button
              type="button"
              onClick={() => setDesignVersion("A")}
              className={`cursor-pointer rounded px-3 py-1 font-semibold whitespace-nowrap transition ${
                isA ? "bg-blue-600 text-white shadow-xs" : "text-slate-300 hover:text-white"
              }`}
            >
              Design A
            </button>
            <button
              type="button"
              onClick={() => setDesignVersion("B")}
              className={`cursor-pointer rounded px-3 py-1 font-semibold whitespace-nowrap transition ${
                !isA ? "bg-blue-600 text-white shadow-xs" : "text-slate-300 hover:text-white"
              }`}
            >
              Design B
            </button>
          </div>
        </div>
      </div>

      {/* Main Header with Chrome Trim */}
      <header
        className={
          isA
            ? "sticky top-[37px] z-40 border-b border-slate-300 bg-white/95 shadow-[0_4px_20px_rgba(15,23,42,0.06)] backdrop-blur-md"
            : "sticky top-[37px] z-40 border-b-2 border-blue-700 bg-slate-50/95 shadow-sm backdrop-blur-md"
        }
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2.5 sm:px-10">
          {/* Official VCG PRINTING & Signs Logo from vcgprinting.com */}
          <Link href="/" className="group flex shrink-0 items-center gap-2.5">
            <div className="overflow-hidden rounded-xs border border-slate-300 bg-black px-2 py-1 shadow-sm transition duration-300 group-hover:border-blue-600">
              <Image
                src="/images/vcg-logo.jpg"
                alt="VCG PRINTING & Signs Logo"
                width={176}
                height={32}
                priority
                className="h-8 w-auto object-contain"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className={`hidden items-center lg:flex ${
              isA
                ? "gap-0.5"
                : "gap-0.5 rounded-full border border-slate-300 bg-white px-2 py-1 shadow-xs"
            }`}
          >
            {navLinks.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              if (item.hasDropdown) {
                return (
                  <div key={item.href} className="group static">
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition ${
                        isA
                          ? `vcg-link-underline ${
                              active ? "text-blue-700" : "text-slate-800 hover:text-slate-950"
                            }`
                          : `rounded-full ${
                              active
                                ? "bg-blue-700 text-white"
                                : "text-slate-800 hover:bg-slate-100 hover:text-slate-950"
                            }`
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                    </Link>

                    {/* 4-Column Chrome Mega-Menu covering all 19 client categories */}
                    <div className="invisible absolute top-full right-0 left-0 z-50 mx-auto max-w-6xl px-5 pt-1 opacity-0 translate-y-1 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 sm:px-10">
                      <div className="bg-chrome-bezel rounded-sm p-5 shadow-2xl">
                        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                          {DIVISION_GROUPS.map((grp) => (
                            <div key={grp}>
                              <div className="border-b border-slate-300 pb-1.5 text-[11px] font-extrabold tracking-wider text-blue-800 uppercase">
                                {grp}
                              </div>
                              <ul className="mt-2 space-y-1">
                                {SIGN_TYPES.filter((s) => s.group === grp).map((st) => (
                                  <li key={st.slug}>
                                    <Link
                                      href={`/signs/${st.slug}`}
                                      className="group/item flex items-center justify-between rounded px-2 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-blue-700 hover:text-white"
                                    >
                                      <span className="truncate">{st.name}</span>
                                      <ArrowRight className="h-3 w-3 shrink-0 opacity-0 transition group-hover/item:translate-x-0.5 group-hover/item:opacity-100" />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-slate-300 pt-3 text-xs">
                          <span className="font-semibold text-slate-700">
                            Engineered for 170+ MPH coastal wind loads &amp; international shipping.
                          </span>
                          <Link
                            href="/signs"
                            className="font-bold text-blue-700 hover:underline"
                          >
                            View All 25 Categories -&gt;
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-2.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition ${
                    isA
                      ? `vcg-link-underline ${
                          active ? "text-blue-700" : "text-slate-800 hover:text-slate-950"
                        }`
                      : `rounded-full ${
                          active
                            ? "bg-blue-700 text-white"
                            : "text-slate-800 hover:bg-slate-100 hover:text-slate-950"
                        }`
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <Link
              href="/customizer"
              className={`inline-flex items-center gap-1.5 bg-[#1d4ed8] px-3.5 py-2 text-[11px] font-bold tracking-wide whitespace-nowrap text-white uppercase shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-md ${
                isA ? "rounded-xs" : "rounded-full px-4"
              }`}
            >
              <Paintbrush className="h-3.5 w-3.5" />
              Customize Sign
            </Link>
            <Link
              href="/checkout"
              className={`bg-chrome-button border border-slate-300 px-3 py-2 text-[11px] font-bold tracking-wide whitespace-nowrap text-slate-900 uppercase transition duration-300 hover:border-slate-950 ${
                isA ? "rounded-xs" : "rounded-full px-4"
              }`}
            >
              ${pricing.depositAmount} Deposit
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="rounded p-2 text-slate-800 hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col space-y-1.5">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded px-3 py-2 text-sm font-semibold ${
                    pathname === item.href
                      ? "bg-blue-700 text-white"
                      : "text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2">
                <Link
                  href="/customizer"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full rounded bg-blue-700 px-4 py-2.5 text-center text-sm font-bold text-white"
                >
                  Launch 2D Sign Customizer
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>{children}</main>

      {/* Footer with Chrome Trim & Real VCG Logo */}
      <footer className="border-t-2 border-slate-300 bg-[#090e1a] text-slate-300">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:px-10">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="inline-block overflow-hidden rounded-xs border border-slate-500/70 bg-black px-2 py-1 shadow">
                <Image
                  src="/images/vcg-logo.jpg"
                  alt="VCG PRINTING & Signs"
                  width={185}
                  height={34}
                  className="h-8 w-auto object-contain"
                />
              </div>
              <p className="mt-3 text-sm font-semibold text-white">{COMPANY_INFO.name}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {COMPANY_INFO.tagline}. Full-scale sign manufacturing, wraps, LED billboards,
                embroidery, welding, and international shipping.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded border border-slate-600 bg-slate-900 px-3 py-1.5 text-xs text-slate-200">
                <ShieldCheck className="h-4 w-4 text-orange-400" />
                UL 48 Shop | {COMPANY_INFO.windRating} Wind Rated
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-[0.2em] text-white uppercase">
                Core Sign Divisions
              </h3>
              <ul className="mt-4 space-y-2 text-xs">
                {SIGN_TYPES.slice(0, 8).map((st) => (
                  <li key={st.slug}>
                    <Link
                      href={`/signs/${st.slug}`}
                      className="text-slate-400 transition hover:text-blue-400"
                    >
                      {st.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-[0.2em] text-white uppercase">
                Marine, Print &amp; Global
              </h3>
              <ul className="mt-4 space-y-2 text-xs">
                {SIGN_TYPES.slice(8, 16).map((st) => (
                  <li key={st.slug}>
                    <Link
                      href={`/signs/${st.slug}`}
                      className="text-slate-400 transition hover:text-blue-400"
                    >
                      {st.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/signs" className="font-bold text-blue-400 hover:underline">
                    View All 25 Categories -&gt;
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-[0.2em] text-white uppercase">
                Shop &amp; Estimating Desk
              </h3>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                <li>{COMPANY_INFO.address}</li>
                <li className="font-bold text-orange-400">{COMPANY_INFO.phone}</li>
                <li>Quotes &amp; Artwork: {COMPANY_INFO.email}</li>
                <li>Zelle Payments: {COMPANY_INFO.zelleEmail}</li>
                <li className="text-slate-400">Mon-Fri: 8:00 AM - 6:00 PM EST</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-slate-300">
                <span className="rounded border border-slate-700 px-2 py-0.5">Stripe / Cards</span>
                <span className="rounded border border-slate-700 px-2 py-0.5">Apple / Google Pay</span>
                <span className="rounded border border-slate-700 px-2 py-0.5">PayPal</span>
                <span className="rounded border border-slate-700 px-2 py-0.5">Zelle Verified</span>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
            <div>
              &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
            </div>
            <div>
              Designed and Developed by{" "}
              <a
                href="http://mobrilz.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-blue-400 underline decoration-blue-500/60 underline-offset-4 hover:text-blue-300"
              >
                MOBRILZ.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
