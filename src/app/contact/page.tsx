"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useVcg } from "@/context/VcgContext";
import { COMPANY_INFO, SIGN_TYPES } from "@/lib/vcg-data";

export default function ContactPage() {
  const { designVersion } = useVcg();
  const isA = designVersion === "A";

  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [signCategory, setSignCategory] = useState(SIGN_TYPES[0].name);
  const [details, setDetails] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className={isA ? "bg-white py-14 text-slate-900" : "bg-[#f4f7fb] py-14 text-slate-900"}>
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="max-w-2xl">
          <span className="text-xs font-bold tracking-[0.22em] text-orange-600 uppercase">
            {COMPANY_INFO.name} | Estimating Desk
          </span>
          <h1
            className={`mt-2 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl ${
              isA ? "font-display-a uppercase" : "font-display-b"
            }`}
          >
            Request a Custom Commercial Bid
          </h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Need 170+ MPH permitting, boat wraps, yacht lettering, apparel kits, welding, or
            international export quotes? Message our estimating desk or{" "}
            <Link href="/customizer" className="font-semibold text-blue-700 underline">
              launch the Sign Customizer
            </Link>{" "}
            for instant self-serve pricing.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="bg-chrome-bezel rounded-xl p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h2 className="mt-4 text-xl font-bold text-slate-950">
                    Commercial Inquiry Received
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Thank you, {name}. Our team at {COMPANY_INFO.name} received your request for{" "}
                    <strong>{signCategory}</strong> and will reply to {email} within 1 business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded bg-blue-700 px-5 py-2 text-xs font-bold text-white"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Chris"
                        className="mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Category / Service Needed
                    </label>
                    <select
                      value={signCategory}
                      onChange={(e) => setSignCategory(e.target.value)}
                      className="mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                    >
                      {SIGN_TYPES.map((st) => (
                        <option key={st.slug} value={st.name}>
                          {st.name}
                        </option>
                      ))}
                      <option value="Multi-Site Commercial Rollout">
                        Multi-Site Commercial Rollout
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Project Scope, Dimensions &amp; Timeline
                    </label>
                    <textarea
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Share sign dimensions, marina/building address, garment quantities, or export port..."
                      className="mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded bg-blue-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
                  >
                    <Send className="h-4 w-4" />
                    Submit Bid Request
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="bg-chrome-bezel rounded-xl p-6">
              <h2 className="text-base font-bold text-slate-950">{COMPANY_INFO.name}</h2>
              <div className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 text-orange-600" />
                  <div>
                    <div className="font-semibold text-slate-900">Estimating &amp; Dispatch</div>
                    <div className="font-bold text-slate-700">{COMPANY_INFO.phone}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-blue-700" />
                  <div>
                    <div className="font-semibold text-slate-900">Quotes &amp; Artwork Desk</div>
                    <div className="text-slate-700">{COMPANY_INFO.email}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-blue-700" />
                  <div>
                    <div className="font-semibold text-slate-900">Shop &amp; Global Shipping</div>
                    <div className="text-slate-700">{COMPANY_INFO.address}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-chrome-bezel overflow-hidden rounded-xl p-2">
              <div className="relative h-48 w-full overflow-hidden rounded-lg">
                <Image
                  src="/images/vcg-fleet-truck.png"
                  alt="VCG PRINTING & Signs Service Fleet Truck"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
