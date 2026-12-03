"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Paintbrush, ShieldCheck, X } from "lucide-react";
import { useVcg } from "@/context/VcgContext";
import { SIGN_TYPES } from "@/lib/vcg-data";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const { designVersion, setDesignVersion, pricing } = useVcg();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isA = designVersion === "A";

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/signs", label: "Sign Types", hasDropdown: true },
    { href: "/gallery", label: "Sign Gallery" },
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
      {/* Topbar: Design A vs Design B Toggle */}
      <div className="sticky top-0 z-50 border-b border-slate-800 bg-[#0b111e] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-6 py-1.5 sm:px-10">
          <div className="inline-flex items-center rounded-md border border-slate-700 bg-slate-900 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setDesignVersion("A")}
              className={`cursor-pointer rounded px-3.5 py-1 font-semibold whitespace-nowrap transition ${
                isA ? "bg-blue-600 text-white shadow-xs" : "text-slate-300 hover:text-white"
              }`}
            >
              Design A
            </button>
            <button
              type="button"
              onClick={() => setDesignVersion("B")}
              className={`cursor-pointer rounded px-3.5 py-1 font-semibold whitespace-nowrap transition ${
                !isA ? "bg-blue-600 text-white shadow-xs" : "text-slate-300 hover:text-white"
              }`}
            >
              Design B
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={
          isA
            ? "sticky top-[37px] z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md"
            : "sticky top-[37px] z-40 border-b-2 border-blue-700 bg-slate-50/95 shadow-sm backdrop-blur-md"
        }
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-10">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5">
            <div
              className={`flex h-10 w-10 items-center justify-center text-white shadow-sm transition-transform duration-300 group-hover:scale-105 ${
                isA
                  ? "rounded-xs bg-slate-950"
                  : "rounded-xl bg-gradient-to-br from-blue-700 to-slate-950"
              }`}
            >
              <svg viewBox="0 0 36 36" className="h-5 w-5" fill="none">
                <path
                  d="M5 9L14.5 27L24 9"
                  stroke="#3B82F6"
                  strokeWidth="3.5"
                  strokeLinecap="square"
                />
                <path d="M17 9H31V14H22V22H31V27H17V9Z" stroke="#E2E8F0" strokeWidth="2.2" />
              </svg>
            </div>
            <div className="whitespace-nowrap">
              <div
                className={`text-lg font-bold tracking-wider uppercase ${
                  isA ? "font-display-a text-slate-950" : "font-display-b text-slate-950"
                }`}
              >
                VCG <span className="text-blue-700">PRINTING</span>
              </div>
              <div className="text-[9px] font-semibold tracking-[0.2em] text-slate-500 uppercase">
                Commercial Signage
              </div>
            </div>
          </Link>

          <nav
            className={`hidden items-center lg:flex ${
              isA
                ? "gap-0.5"
                : "gap-0.5 rounded-full border border-slate-200 bg-white px-2 py-1 shadow-xs"
            }`}
          >
            {navLinks.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              if (item.hasDropdown) {
                return (
                  <div key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition ${
                        isA
                          ? `vcg-link-underline ${
                              active ? "text-blue-700" : "text-slate-700 hover:text-slate-950"
                            }`
                          : `rounded-full ${
                              active
                                ? "bg-blue-700 text-white"
                                : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                            }`
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                    </Link>

                    <div className="invisible absolute top-full left-0 z-50 w-80 pt-2 opacity-0 translate-y-1 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <div
                        className={`border border-slate-200 bg-white p-2 shadow-2xl ${
                          isA ? "rounded-sm" : "rounded-2xl"
                        }`}
                      >
                        {SIGN_TYPES.map((st) => (
                          <Link
                            key={st.slug}
                            href={`/signs/${st.slug}`}
                            className="group/item flex items-center justify-between rounded-lg px-3 py-2 text-sm transition hover:bg-blue-50"
                          >
                            <div className="flex items-center gap-3">
                              <Image
                                src={st.imageUrl}
                                alt={st.name}
                                width={48}
                                height={36}
                                className="h-9 w-12 shrink-0 rounded object-cover"
                              />
                              <div>
                                <div className="font-bold text-slate-900 group-hover/item:text-blue-700">
                                  {st.name}
                                </div>
                                <div className="text-[11px] text-slate-500">
                                  From ${st.basePrice.toLocaleString()} + ${st.ratePerSqFt}/sq ft
                                </div>
                              </div>
                            </div>
                            <ArrowRight className="h-3.5 w-3.5 text-slate-300 transition group-hover/item:translate-x-0.5 group-hover/item:text-blue-700" />
                          </Link>
                        ))}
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
                          active ? "text-blue-700" : "text-slate-700 hover:text-slate-950"
                        }`
                      : `rounded-full ${
                          active
                            ? "bg-blue-700 text-white"
                            : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                        }`
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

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
              className={`border border-slate-300 bg-white px-3 py-2 text-[11px] font-bold tracking-wide whitespace-nowrap text-slate-900 uppercase transition duration-300 hover:border-slate-950 hover:bg-slate-50 ${
                isA ? "rounded-xs" : "rounded-full px-4"
              }`}
            >
              ${pricing.depositAmount} Deposit
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="rounded p-2 text-slate-800 hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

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

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0b111e] text-slate-300">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:px-10">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="font-display-a text-2xl font-bold tracking-wider text-white uppercase">
                VCG <span className="text-blue-400">PRINTING</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Commercial sign fabrication, fleet graphics, and corridor pylon installations in
                Royal Blue, Black, and Metallic Silver for local and regional businesses.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-300">
                <ShieldCheck className="h-4 w-4 text-blue-400" />
                UL 48 Listed Shop | Local &amp; National Install
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-[0.2em] text-white uppercase">
                Sign Divisions
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {SIGN_TYPES.map((st) => (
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
                Tools &amp; Resources
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <Link href="/customizer" className="text-slate-400 hover:text-blue-400">
                    2D Sign Customizer &amp; Calculator
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="text-slate-400 hover:text-blue-400">
                    Completed Sign Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/checkout" className="text-slate-400 hover:text-blue-400">
                    ${pricing.depositAmount} Fabrication Queue Deposit
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-slate-400 hover:text-blue-400">
                    About VCG Printing
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-slate-400 hover:text-blue-400">
                    Request a Commercial Bid
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-[0.2em] text-white uppercase">
                Commercial Desk
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                <li>Estimating Desk: (214) 555-0192</li>
                <li>Quotes &amp; Artwork: quotes@vcgprinting.com</li>
                <li>Zelle Payments: payments@vcgprinting.com</li>
                <li>Mon-Fri: 8:00 AM - 6:00 PM CST</li>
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
            <div>&copy; {new Date().getFullYear()} VCG Printing. All rights reserved.</div>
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
