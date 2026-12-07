"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  CreditCard,
  Lock,
  Paintbrush,
  QrCode,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useVcg } from "@/context/VcgContext";
import { calculateEstimate, COMPANY_INFO, OrderSubmission, SIGN_TYPES } from "@/lib/vcg-data";

export default function CheckoutPage() {
  const { designVersion, pendingDraft, pricing, addOrder, setPendingDraft } = useVcg();
  const isA = designVersion === "A";

  const fallbackSpec = SIGN_TYPES[0];
  const fallbackEst = calculateEstimate(
    fallbackSpec.slug,
    fallbackSpec.defaultWidthFt,
    fallbackSpec.defaultHeightFt,
    "front-lit",
    true,
    pricing
  );

  const activeDraft = pendingDraft || {
    signType: fallbackSpec.slug,
    signTypeLabel: fallbackSpec.name,
    signText: "CUSTOM SIGN PROJECT",
    tagline: "COMMERCIAL FABRICATION SLOT",
    fontName: "Barlow Condensed",
    paletteName: "Royal Blue & Metallic Silver",
    mountingStyle: "Flush Direct-to-Fascia",
    widthFt: fallbackSpec.defaultWidthFt,
    heightFt: fallbackSpec.defaultHeightFt,
    illumination: "front-lit" as const,
    includeInstallEstimate: true,
    estimatedLow: fallbackEst.low,
    estimatedHigh: fallbackEst.high,
    watermarkedPreviewUrl: "",
  };

  const [customerName, setCustomerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cityState, setCityState] = useState("");
  const [notes, setNotes] = useState("");

  const [paymentTab, setPaymentTab] = useState<"stripe" | "paypal" | "zelle">("stripe");
  const [cardNumber, setCardNumber] = useState("4242 **** **** 4242");
  const [cardExpiry, setCardExpiry] = useState("09/29");
  const [cardCvc, setCardCvc] = useState("842");
  const [zelleReference, setZelleReference] = useState("");
  const [formError, setFormError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState<OrderSubmission | null>(null);

  const handleSubmit = (e: React.FormEvent, expressLabel?: string) => {
    e.preventDefault();
    setFormError("");

    if (!customerName.trim() || !companyName.trim() || !email.trim()) {
      setFormError("Please fill in your full name, company name, and email address.");
      return;
    }

    if (paymentTab === "zelle" && !zelleReference.trim()) {
      setFormError(
        "Please enter your Zelle bank confirmation / reference number so VCG staff can verify your transfer."
      );
      return;
    }

    const orderId = `VCG-2026-${Math.floor(1050 + Math.random() * 8900)}`;
    const methodLabel: OrderSubmission["paymentMethod"] =
      paymentTab === "zelle"
        ? "Zelle"
        : paymentTab === "paypal"
          ? "PayPal"
          : "Stripe (Card / Apple Pay / Google Pay)";

    const newOrder: OrderSubmission = {
      id: orderId,
      createdAt: new Date().toLocaleString(),
      customerName: customerName.trim(),
      companyName: companyName.trim(),
      email: email.trim(),
      phone: phone.trim() || "(Not provided)",
      cityState: cityState.trim() || "United States",
      signType: activeDraft.signType,
      signTypeLabel: activeDraft.signTypeLabel,
      signText: activeDraft.signText,
      tagline: activeDraft.tagline,
      fontName: activeDraft.fontName,
      paletteName: activeDraft.paletteName,
      mountingStyle: activeDraft.mountingStyle,
      widthFt: activeDraft.widthFt,
      heightFt: activeDraft.heightFt,
      illumination: activeDraft.illumination,
      includeInstallEstimate: activeDraft.includeInstallEstimate,
      estimatedLow: activeDraft.estimatedLow,
      estimatedHigh: activeDraft.estimatedHigh,
      depositPaid: pricing.depositAmount,
      paymentMethod: methodLabel,
      zelleReference: paymentTab === "zelle" ? zelleReference.trim() : undefined,
      status: paymentTab === "zelle" ? "Zelle Pending Verification" : "Deposit Paid",
      watermarkedPreviewUrl: activeDraft.watermarkedPreviewUrl,
      uploadedLogoUrl: activeDraft.uploadedLogoUrl,
      uploadedLogoName: activeDraft.uploadedLogoName,
      notes: expressLabel ? `[Express: ${expressLabel}] ${notes}`.trim() : notes.trim(),
    };

    addOrder(newOrder);
    setPendingDraft(null);
    setConfirmedOrder(newOrder);
  };

  if (confirmedOrder) {
    return (
      <div className={isA ? "bg-white py-16 text-slate-900" : "bg-[#f4f7fb] py-16 text-slate-900"}>
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-xl border border-emerald-300 bg-white p-8 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600/20 text-emerald-500">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <div>
                <div className="text-xs font-bold tracking-widest text-emerald-500 uppercase">
                  Fabrication Queue Reservation Logged
                </div>
                <h1 className="text-2xl font-extrabold">
                  Order #{confirmedOrder.id} - {confirmedOrder.status}
                </h1>
              </div>
            </div>

              <div className="mt-2 text-sm text-slate-600">
                Thank you, <strong>{confirmedOrder.customerName}</strong>. Your $
                {confirmedOrder.depositPaid}.00 queue reservation for{" "}
                <strong>{confirmedOrder.companyName}</strong> has been added to the{" "}
                {COMPANY_INFO.name} production queue via{" "}
                <strong>{confirmedOrder.paymentMethod}</strong>.
              </div>

            {confirmedOrder.zelleReference && (
              <div className="mt-4 rounded border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
                <strong>Zelle Reference Logged:</strong> {confirmedOrder.zelleReference} - Our
                estimating team will confirm receipt and dispatch your formal proof.
              </div>
            )}

            <div className="mt-6 grid gap-4 rounded-lg border border-slate-200 bg-slate-50 p-5 text-xs text-slate-800 sm:grid-cols-2">
              <div>
                <div className="opacity-70">Sign Type</div>
                <div className="mt-0.5 font-bold">{confirmedOrder.signTypeLabel}</div>
              </div>
              <div>
                <div className="opacity-70">Dimensions &amp; Lighting</div>
                <div className="mt-0.5 font-bold">
                  {confirmedOrder.widthFt}&apos; x {confirmedOrder.heightFt}&apos; |{" "}
                  {confirmedOrder.illumination}
                </div>
              </div>
              <div>
                <div className="opacity-70">Preliminary Budget Range</div>
                <div className="mt-0.5 font-bold">
                  ${confirmedOrder.estimatedLow.toLocaleString()} - $
                  {confirmedOrder.estimatedHigh.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="opacity-70">Deposit Recorded</div>
                <div className="mt-0.5 font-bold text-emerald-400">
                  ${confirmedOrder.depositPaid}.00 USD
                </div>
              </div>
            </div>

            {confirmedOrder.watermarkedPreviewUrl && (
              <div className="mt-5">
                <div className="mb-2 text-xs font-bold uppercase tracking-wider opacity-75">
                  Attached Watermarked Proof
                </div>
                <img
                  src={confirmedOrder.watermarkedPreviewUrl}
                  alt="Watermarked Proof"
                  className="w-full rounded border border-slate-700"
                />
              </div>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/gallery"
                className="rounded bg-blue-700 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-800"
              >
                Explore Completed Work
              </Link>
              <Link
                href="/customizer"
                className="rounded border border-slate-300 px-5 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-100"
              >
                Design Another Sign
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={isA ? "bg-white py-12 text-slate-900" : "bg-[#f4f7fb] py-12 text-slate-900"}>
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Link
          href="/customizer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Sign Customizer
        </Link>

        <h1
          className={`mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl ${
            isA ? "font-display-a uppercase" : "font-display-b"
          }`}
        >
          Fabrication Queue Deposit Checkout (${pricing.depositAmount} USD)
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Reserve your engineering, formal proof, and fabrication queue slot. Your deposit is 100%
          applied toward your final approved signage invoice.
        </p>

        <form onSubmit={(e) => handleSubmit(e)} className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* LEFT: CUSTOMER DETAILS & PAYMENT METHODS */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                <Building2 className="h-4 w-4 text-blue-500" />
                1. Commercial Project &amp; Contact Information
              </h2>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Chris Johnson"
                    className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Company / Business Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Apex Logistics LLC"
                    className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="chris@company.com"
                    className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 234-5678"
                    className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700">
                    Installation City &amp; State
                  </label>
                  <input
                    type="text"
                    value={cityState}
                    onChange={(e) => setCityState(e.target.value)}
                    placeholder="Dallas, TX"
                    className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700">
                    Site / Wall / Mounting Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Brick facade, 2nd-story elevation, permit questions, or deadline..."
                    className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>
              </div>
            </div>

            {/* PAYMENT METHOD TABS (Stripe / PayPal / Zelle) */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="flex items-center gap-2 text-sm font-bold tracking-wider text-slate-950 uppercase">
                <CreditCard className="h-4 w-4 text-blue-700" />
                2. Select Deposit Payment Method (${pricing.depositAmount}.00 USD)
              </h2>

              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setPaymentTab("stripe")}
                  className={`cursor-pointer rounded-md border px-3 py-2.5 text-left text-xs font-bold transition ${
                    paymentTab === "stripe"
                      ? "border-blue-700 bg-blue-700 text-white"
                      : "border-slate-300 bg-slate-50 text-slate-800 hover:border-slate-400"
                  }`}
                >
                  <div>Card / Apple / Google Pay</div>
                  <div className="mt-0.5 text-[10px] opacity-80">Powered by Stripe</div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentTab("paypal")}
                  className={`cursor-pointer rounded-md border px-3 py-2.5 text-left text-xs font-bold transition ${
                    paymentTab === "paypal"
                      ? "border-blue-700 bg-blue-700 text-white"
                      : "border-slate-300 bg-slate-50 text-slate-800 hover:border-slate-400"
                  }`}
                >
                  <div>PayPal Checkout</div>
                  <div className="mt-0.5 text-[10px] opacity-80">Instant Authorization</div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentTab("zelle")}
                  className={`cursor-pointer rounded-md border px-3 py-2.5 text-left text-xs font-bold transition ${
                    paymentTab === "zelle"
                      ? "border-blue-700 bg-blue-700 text-white"
                      : "border-slate-300 bg-slate-50 text-slate-800 hover:border-slate-400"
                  }`}
                >
                  <div>Zelle Bank Transfer</div>
                  <div className="mt-0.5 text-[10px] opacity-80">QR + Bank Reference #</div>
                </button>
              </div>

              {/* STRIPE PANEL */}
              {paymentTab === "stripe" && (
                <div className="mt-5 space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={(e) => handleSubmit(e, "Apple Pay")}
                      className="flex cursor-pointer items-center justify-center gap-2 rounded bg-black px-4 py-2.5 text-xs font-bold text-white ring-1 ring-slate-600 hover:bg-slate-900"
                    >
                      <Smartphone className="h-4 w-4" />
                      Apple Pay (${pricing.depositAmount})
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleSubmit(e, "Google Pay")}
                      className="flex cursor-pointer items-center justify-center gap-2 rounded bg-slate-800 px-4 py-2.5 text-xs font-bold text-white ring-1 ring-slate-600 hover:bg-slate-700"
                    >
                      <Smartphone className="h-4 w-4" />
                      Google Pay (${pricing.depositAmount})
                    </button>
                  </div>

                  <div className="relative flex items-center py-1 text-[11px] uppercase opacity-60">
                    <div className="grow border-t border-slate-600/40" />
                    <span className="px-3">Or Credit / Debit Card</span>
                    <div className="grow border-t border-slate-600/40" />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-700">
                        Card Number
                      </label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Expiration
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">CVC</label>
                      <input
                        type="text"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* PAYPAL PANEL */}
              {paymentTab === "paypal" && (
                <div className="mt-5 rounded border border-blue-200 bg-blue-50 p-4 text-xs text-slate-800">
                  <div className="font-bold text-blue-800">PayPal Express Deposit Checkout</div>
                  <p className="mt-1 text-slate-600">
                    Click &ldquo;Complete ${pricing.depositAmount} Deposit&rdquo; below to authorize
                    your ${pricing.depositAmount}.00 fabrication slot deposit via PayPal Business
                    Checkout.
                  </p>
                </div>
              )}

              {/* ZELLE PANEL */}
              {paymentTab === "zelle" && (
                <div className="mt-5 space-y-4 rounded-lg border border-purple-200 bg-purple-50 p-5 text-slate-900">
                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                    <div className="shrink-0 rounded-lg border border-purple-200 bg-white p-2.5 text-slate-950 shadow-xs">
                      <QrCode className="h-20 w-20 text-purple-800" />
                      <div className="mt-1 text-center text-[9px] font-black tracking-wider uppercase">
                        VCG ZELLE QR
                      </div>
                    </div>
                    <div className="text-xs">
                      <div className="font-bold text-purple-900 uppercase">
                        Zelle Offline Bank Transfer Instructions
                      </div>
                      <p className="mt-1 text-slate-700">
                        Because Zelle does not provide automated website checkout APIs, send{" "}
                        <strong>${pricing.depositAmount}.00 USD</strong> directly from your banking
                        app and enter your confirmation code below for manual VCG staff
                        verification:
                      </p>
                      <ul className="mt-2 space-y-1 font-mono text-[11px] text-slate-800">
                        <li>Zelle Recipient: {COMPANY_INFO.name}</li>
                        <li>Zelle Email: {COMPANY_INFO.zelleEmail}</li>
                        <li>Zelle Phone: {COMPANY_INFO.phone}</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800">
                      Your Bank Zelle Confirmation / Reference Number *
                    </label>
                    <input
                      type="text"
                      value={zelleReference}
                      onChange={(e) => setZelleReference(e.target.value)}
                      placeholder="e.g. ZELLE-CHASE-9941203"
                      className="mt-1.5 w-full rounded border border-purple-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 outline-none focus:border-purple-600"
                    />
                  </div>
                </div>
              )}

              {formError && (
                <div className="mt-4 rounded border border-rose-300 bg-rose-50 p-3 text-xs font-semibold text-rose-700">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded bg-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-blue-800"
              >
                <Lock className="h-4 w-4" />
                {paymentTab === "zelle"
                  ? `Submit Zelle Reference & Reserve Slot ($${pricing.depositAmount})`
                  : `Complete $${pricing.depositAmount}.00 Deposit Reservation`}
              </button>
            </div>
          </div>

          {/* RIGHT: ORDER & SPEC SUMMARY */}
          <div className="lg:col-span-5">
            <div className="sticky top-20 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-700/30 pb-3">
                <h2 className="text-sm font-bold uppercase tracking-wider">
                  Sign Configuration Summary
                </h2>
                <Link
                  href="/customizer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-500 hover:underline"
                >
                  <Paintbrush className="h-3 w-3" /> Edit Design
                </Link>
              </div>

              {activeDraft.watermarkedPreviewUrl && (
                <div className="mt-4 overflow-hidden rounded border border-slate-700">
                  <img
                    src={activeDraft.watermarkedPreviewUrl}
                    alt="Watermarked Customizer Proof"
                    className="w-full"
                  />
                </div>
              )}

              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="opacity-70">Sign Category</span>
                  <span className="font-bold">{activeDraft.signTypeLabel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Primary Sign Text</span>
                  <span className="font-bold">{activeDraft.signText}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Dimensions</span>
                  <span className="font-bold">
                    {activeDraft.widthFt} ft x {activeDraft.heightFt} ft
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Color Palette</span>
                  <span className="font-bold">{activeDraft.paletteName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Illumination</span>
                  <span className="font-bold uppercase">{activeDraft.illumination}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Uploaded Logo</span>
                  <span className="font-bold">
                    {activeDraft.uploadedLogoName || "None attached"}
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-2 border-t border-slate-700/30 pt-4">
                <div className="flex justify-between text-xs">
                  <span className="opacity-75">Preliminary Total Range</span>
                  <span className="font-semibold">
                    ${activeDraft.estimatedLow.toLocaleString()} - $
                    {activeDraft.estimatedHigh.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-base font-extrabold">
                  <span>Queue Deposit Due Today</span>
                  <span className="text-blue-500">${pricing.depositAmount}.00 USD</span>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded bg-blue-600/10 p-3 text-[11px] text-blue-400">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  100% of your ${pricing.depositAmount} deposit is credited toward your final
                  approved commercial signage invoice.
                </span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
