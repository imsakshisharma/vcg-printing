"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Layers, Wrench } from "lucide-react";
import { useVcg } from "@/context/VcgContext";

export default function SowBlueprintPage() {
  const { designVersion } = useVcg();
  const isA = designVersion === "A";

  const wpMapping = [
    {
      feature: "Dual UI/UX Theme (Royal Blue, Black, Metallic Silver)",
      demoImpl: "Bright Design A (Jones Architectural) & Design B (Executive Silver)",
      wpImpl:
        "WordPress Block Theme / Astra + Elementor Pro Global Colors & Oswald/Montserrat Typography",
      cost: "$0 Ongoing",
    },
    {
      feature: "Dedicated Sign Type Pages (Channel, Monument, Pylon, Fleet, etc.)",
      demoImpl: "/signs/[slug] dynamic routes",
      wpImpl: "WordPress Custom Post Type (`sign_type`) + ACF Spec Fields + Elementor Template",
      cost: "$0 Ongoing",
    },
    {
      feature: "Categorized Sign Gallery & Easy Staff Uploads",
      demoImpl: "/gallery + /admin Gallery Manager",
      wpImpl:
        "WP Custom Post Type (`sign_project`) + Taxonomy Filter + Native WP Media Uploader",
      cost: "$0 Ongoing",
    },
    {
      feature: "Simple 2D Sign Customizer + Watermarked Proof",
      demoImpl: "HTML5 <canvas> with diagonal 'PREVIEW ONLY - VCG PRINTING'",
      wpImpl:
        "Lightweight Custom WordPress Plugin / Shortcode (`[vcg_sign_customizer]`) running pure JS Canvas in browser",
      cost: "$0 Ongoing (No AI Fees)",
    },
    {
      feature: "Dynamic Price Estimate + $250 Deposit Checkout",
      demoImpl: "Formula calculator + /checkout deposit order",
      wpImpl:
        "JS Estimate Calculator passing hidden meta fields into WooCommerce Fixed-Deposit Product",
      cost: "$0 Ongoing",
    },
    {
      feature: "Stripe (Cards/Apple/Google Pay), PayPal & Zelle",
      demoImpl: "/checkout 3-tab payment flow + Bank Ref #",
      wpImpl:
        "WooCommerce Stripe Gateway + WooCommerce PayPal Payments + Custom Offline Zelle Gateway (QR + Bank Ref #)",
      cost: "Standard gateway fees only",
    },
    {
      feature: "Safe Migration, 301 Redirects & Staging",
      demoImpl: "Prototype verification before WP build",
      wpImpl:
        "Full cPanel/WP backup, private staging URL, RankMath/Redirection 301 map, DNS switch",
      cost: "Included in $960 SOW",
    },
  ];

  return (
    <div className={isA ? "bg-white py-14 text-slate-900" : "bg-[#f4f7fb] py-14 text-slate-900"}>
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded bg-blue-50 px-3 py-1 text-xs font-bold tracking-widest text-blue-700 uppercase ring-1 ring-blue-200">
            <Layers className="h-3.5 w-3.5" />
            SOW &amp; WordPress Migration Architecture
          </span>
          <h1
            className={`mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl ${
              isA ? "font-display-a uppercase" : "font-display-b"
            }`}
          >
            How This Prototype Maps 1:1 to WordPress + WooCommerce ($960 SOW)
          </h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            This Next.js prototype lets Chris approve the exact UI/UX design, pages, and user flow
            first. Every feature demonstrated here is engineered so it builds cleanly inside
            WordPress + WooCommerce with zero expensive recurring SaaS/AI subscriptions.
          </p>
        </div>

        {/* Mapping Table */}
        <div className="mt-10 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-950 text-white">
                <th className="px-4 py-3.5 font-bold">SOW Deliverable</th>
                <th className="px-4 py-3.5 font-bold">Demo Prototype</th>
                <th className="px-4 py-3.5 font-bold">WordPress Production Implementation</th>
                <th className="px-4 py-3.5 font-bold">Monthly Cost</th>
              </tr>
            </thead>
            <tbody>
              {wpMapping.map((row) => (
                <tr key={row.feature} className="border-b border-slate-100">
                  <td className="px-4 py-3.5 font-bold text-slate-950">{row.feature}</td>
                  <td className="px-4 py-3.5 text-slate-600">{row.demoImpl}</td>
                  <td className="px-4 py-3.5 font-medium text-blue-700">{row.wpImpl}</td>
                  <td className="px-4 py-3.5 font-bold text-emerald-700">{row.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Milestones */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              step: "Milestone 1 (40% - $384)",
              title: "Kickoff, Homepage & Gallery Design",
              items: [
                "Client approves Design Version A or B",
                "Full backup of existing live site",
                "Private staging WordPress + Astra/Elementor setup",
                "Homepage, Dedicated Sign Pages & Filterable Gallery",
              ],
            },
            {
              step: "Milestone 2 (40% - $384)",
              title: "Customizer, Calculator & Payments",
              items: [
                "Custom WP JS 2D Sign Customizer shortcode + Watermark",
                "Dynamic dimension & spec estimate calculator",
                "WooCommerce $250 Deposit Checkout (Stripe, PayPal, Zelle)",
                "Staff Order Queue, Logo Download & Formal Quote workflow",
              ],
            },
            {
              step: "Milestone 3 (20% - $192)",
              title: "SEO 301 Migration, Training & Launch",
              items: [
                "301 redirects mapped to preserve existing Google rankings",
                "Mobile/tablet/desktop QA + live gateway tests",
                "Recorded video admin walkthrough for VCG team",
                "Zero-downtime DNS switch + 30-day post-launch support",
              ],
            },
          ].map((m) => (
            <div
              key={m.step}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="text-xs font-bold tracking-wider text-blue-700 uppercase">
                {m.step}
              </div>
              <h2 className="mt-1 text-lg font-bold text-slate-950">{m.title}</h2>
              <ul className="mt-4 space-y-2 text-xs text-slate-700">
                {m.items.map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-slate-950 p-6 text-white shadow-lg">
          <div className="flex items-center gap-3">
            <Wrench className="h-6 w-6 text-blue-400" />
            <div>
              <div className="text-sm font-bold">Ready for WordPress Kickoff</div>
              <div className="text-xs text-slate-300">
                Test the Customizer, Checkout, and Admin Panel right now on localhost.
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <Link
              href="/customizer"
              className="rounded bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-500"
            >
              Test Customizer
            </Link>
            <Link
              href="/admin"
              className="rounded border border-slate-600 px-4 py-2 text-xs font-bold text-slate-100 hover:bg-slate-800"
            >
              Test Admin Panel
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
