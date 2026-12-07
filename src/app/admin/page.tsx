"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ClipboardList,
  DollarSign,
  Download,
  ImagePlus,
  Images,
  Plus,
  RotateCcw,
  Send,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { useVcg } from "@/context/VcgContext";
import {
  GalleryProject,
  OrderStatus,
  OrderSubmission,
  SIGN_TYPES,
  SignCategorySlug,
} from "@/lib/vcg-data";
import { ProjectVisual } from "@/components/ProjectVisual";

export default function AdminPanelPage() {
  const {
    designVersion,
    orders,
    updateOrderStatus,
    projects,
    addProject,
    deleteProject,
    toggleProjectFeatured,
    pricing,
    updatePricing,
    resetDemoData,
  } = useVcg();
  const isA = designVersion === "A";

  const [activeTab, setActiveTab] = useState<"orders" | "gallery" | "pricing">("orders");
  const [statusFilter, setStatusFilter] = useState<"ALL" | OrderStatus>("ALL");
  const [quoteModalOrder, setQuoteModalOrder] = useState<OrderSubmission | null>(null);
  const [quoteAmountInput, setQuoteAmountInput] = useState("");
  const [pricingSavedToast, setPricingSavedToast] = useState(false);

  // Add New Gallery Project form state
  const [newTitle, setNewTitle] = useState("");
  const [newClient, setNewClient] = useState("");
  const [newCategory, setNewCategory] = useState<SignCategorySlug>("channel-letters");
  const [newLocation, setNewLocation] = useState("");
  const [newDimensions, setNewDimensions] = useState("");
  const [newSummary, setNewSummary] = useState("");
  const [newMaterials, setNewMaterials] = useState("");
  const [newImageDataUrl, setNewImageDataUrl] = useState("");
  const [projectSuccessMsg, setProjectSuccessMsg] = useState("");

  const filteredOrders =
    statusFilter === "ALL" ? orders : orders.filter((o) => o.status === statusFilter);

  const handleDownloadCustomerLogo = (order: OrderSubmission) => {
    if (order.uploadedLogoUrl) {
      const a = document.createElement("a");
      a.href = order.uploadedLogoUrl;
      a.download = order.uploadedLogoName || `${order.id}-customer-logo.png`;
      a.click();
      return;
    }

    // Generate clean sample SVG vector download for pre-populated seed orders
    const sampleSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="160" viewBox="0 0 420 160">
      <rect width="420" height="160" fill="#0f172a"/>
      <rect x="14" y="14" width="392" height="132" fill="none" stroke="#3b82f6" stroke-width="4"/>
      <text x="210" y="84" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-weight="bold" font-size="28">${order.companyName}</text>
      <text x="210" y="114" text-anchor="middle" fill="#93c5fd" font-family="Arial, sans-serif" font-size="13">CUSTOMER VECTOR ARTWORK (${order.id})</text>
    </svg>`;
    const blob = new Blob([sampleSvg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = order.uploadedLogoName || `${order.id}-logo.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDispatchFormalQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteModalOrder) return;
    const numeric = Number(quoteAmountInput) || quoteModalOrder.estimatedHigh;
    updateOrderStatus(quoteModalOrder.id, "Formal Quote Sent", numeric);
    setQuoteModalOrder(null);
    setQuoteAmountInput("");
  };

  const handleProjectImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setNewImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddGalleryProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const catSpec = SIGN_TYPES.find((s) => s.slug === newCategory) || SIGN_TYPES[0];

    const created: GalleryProject = {
      id: `proj-${Date.now()}`,
      title: newTitle.trim(),
      client: newClient.trim() || "Commercial Client",
      category: newCategory,
      categoryLabel: catSpec.name,
      location: newLocation.trim() || "United States",
      dimensions: newDimensions.trim() || "10 ft W x 3 ft H",
      year: "2026",
      featured: true,
      summary:
        newSummary.trim() ||
        "Custom commercial signage fabricated and installed by VCG PRINTING & Signs.",
      materials: newMaterials.trim() || "Architectural Aluminum & UL LED",
      illumination: catSpec.illuminationSupport ? "Front-Lit LED" : "Non-Illuminated",
      imageUrl: catSpec.imageUrl,
      imageDataUrl: newImageDataUrl || undefined,
      visualStyle: {
        bgPrimary: "#0f172a",
        bgSecondary: "#1e3a8a",
        accentColor: "#3b82f6",
        signText: newTitle.trim().slice(0, 18).toUpperCase(),
        subText: newLocation.trim().toUpperCase() || "VCG INSTALLATION",
        signKind:
          newCategory === "monument-signs"
            ? "monument"
            : newCategory === "billboards"
              ? "pylon"
              : newCategory === "neon-signs" || newCategory === "led-digital-signage"
                ? "dimensional"
                : newCategory === "fleet-wraps" || newCategory === "boat-wraps"
                  ? "fleet"
                  : newCategory === "retail-signs"
                    ? "interior"
                    : "channel",
      },
    };

    addProject(created);
    setNewTitle("");
    setNewClient("");
    setNewLocation("");
    setNewDimensions("");
    setNewSummary("");
    setNewMaterials("");
    setNewImageDataUrl("");
    setProjectSuccessMsg("Project published! View it live on the Sign Gallery page.");
    setTimeout(() => setProjectSuccessMsg(""), 4000);
  };

  return (
    <div className={isA ? "bg-white py-12 text-slate-900" : "bg-[#f4f7fb] py-12 text-slate-900"}>
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Admin Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
          <div>
            <span className="rounded bg-blue-50 px-2.5 py-1 text-[11px] font-bold tracking-widest text-blue-700 uppercase ring-1 ring-blue-200">
              WordPress + WooCommerce Backend Simulation
            </span>
            <h1
              className={`mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl ${
                isA ? "font-display-a uppercase" : "font-display-b"
              }`}
            >
              VCG PRINTING &amp; Signs Staff Admin Panel &amp; Queue
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Manage deposit submissions, verify Zelle bank references, download uploaded logos,
              upload new gallery photos without code, and adjust pricing rates.
            </p>
          </div>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo Data
          </button>
        </div>

        {/* Admin Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold transition ${
              activeTab === "orders"
                ? "bg-blue-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
            }`}
          >
            <ClipboardList className="h-4 w-4" />
            Order &amp; Deposit Queue ({orders.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("gallery")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold transition ${
              activeTab === "gallery"
                ? "bg-blue-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
            }`}
          >
            <Images className="h-4 w-4" />
            Sign Gallery Manager ({projects.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("pricing")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold transition ${
              activeTab === "pricing"
                ? "bg-blue-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
            }`}
          >
            <DollarSign className="h-4 w-4" />
            Pricing Formula &amp; Deposit Setup
          </button>
        </div>

        {/* TAB 1: ORDER & DEPOSIT QUEUE */}
        {activeTab === "orders" && (
          <div className="mt-8 space-y-5">
            <div className="flex flex-wrap gap-2 text-xs">
              {(
                [
                  "ALL",
                  "Zelle Pending Verification",
                  "Deposit Paid",
                  "In Proofing",
                  "Formal Quote Sent",
                ] as const
              ).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`cursor-pointer rounded px-3 py-1.5 font-semibold ${
                    statusFilter === st
                      ? "bg-blue-700 text-white"
                      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-blue-700">
                          {order.id}
                        </span>
                        <span
                          className={`rounded px-2.5 py-0.5 text-[11px] font-bold ${
                            order.status === "Zelle Pending Verification"
                              ? "bg-amber-100 text-amber-800"
                              : order.status === "Formal Quote Sent"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {order.status}
                        </span>
                        <span className="text-xs text-slate-400">{order.createdAt}</span>
                      </div>
                      <h3 className="mt-1 text-lg font-bold text-slate-950">
                        {order.companyName} - {order.signTypeLabel}
                      </h3>
                      <div className="text-xs text-slate-600">
                        Contact: {order.customerName} ({order.email} | {order.phone}) |{" "}
                        {order.cityState}
                      </div>
                    </div>

                    <div className="text-right text-xs">
                      <div className="font-bold text-emerald-700">
                        ${order.depositPaid} Deposit ({order.paymentMethod})
                      </div>
                      <div className="text-slate-600">
                        Preliminary Est: ${order.estimatedLow.toLocaleString()} - $
                        {order.estimatedHigh.toLocaleString()}
                      </div>
                      {order.formalQuoteAmount && (
                        <div className="mt-1 font-bold text-blue-700">
                          Formal Quote Dispatched: ${order.formalQuoteAmount.toLocaleString()}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-12">
                    <div className="space-y-1.5 text-xs text-slate-700 md:col-span-8">
                      <div>
                        <strong>Sign Copy:</strong> &ldquo;{order.signText}&rdquo;{" "}
                        {order.tagline && `- ${order.tagline}`}
                      </div>
                      <div>
                        <strong>Dimensions &amp; Lighting:</strong> {order.widthFt}&apos; W x{" "}
                        {order.heightFt}&apos; H | {order.illumination} | {order.mountingStyle}
                      </div>
                      <div>
                        <strong>Font &amp; Palette:</strong> {order.fontName} | {order.paletteName}
                      </div>
                      {order.zelleReference && (
                        <div className="font-mono font-semibold text-amber-700">
                          <strong>Zelle Bank Ref:</strong> {order.zelleReference}
                        </div>
                      )}
                      {order.notes && (
                        <div className="text-slate-600">
                          <strong>Customer Notes:</strong> {order.notes}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2 md:col-span-4">
                      <button
                        type="button"
                        onClick={() => handleDownloadCustomerLogo(order)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                      >
                        <Download className="h-3.5 w-3.5 text-blue-700" />
                        Download Logo
                      </button>

                      {order.status === "Zelle Pending Verification" && (
                        <button
                          type="button"
                          onClick={() => updateOrderStatus(order.id, "Deposit Paid")}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Confirm Zelle Payment
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setQuoteModalOrder(order);
                          setQuoteAmountInput(String(order.estimatedHigh));
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-blue-700 px-3 py-2 text-xs font-bold text-white hover:bg-blue-800"
                      >
                        <Send className="h-3.5 w-3.5" />
                        Dispatch Final Quote
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: GALLERY MANAGER (UPLOAD WITHOUT CODE) */}
        {activeTab === "gallery" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddGalleryProject}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5"
            >
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-950">
                <Plus className="h-4 w-4 text-blue-700" />
                Add Completed Sign Project (Zero Coding)
              </h2>

              <div className="mt-4 space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Sterling Logistics - Channel Letters"
                    className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700">Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as SignCategorySlug)}
                      className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-blue-600"
                    >
                      {SIGN_TYPES.map((st) => (
                        <option key={st.slug} value={st.slug}>
                          {st.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700">Location</label>
                    <input
                      type="text"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      placeholder="Austin, TX"
                      className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700">Client Name</label>
                    <input
                      type="text"
                      value={newClient}
                      onChange={(e) => setNewClient(e.target.value)}
                      placeholder="Sterling Freight"
                      className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700">Dimensions</label>
                    <input
                      type="text"
                      value={newDimensions}
                      onChange={(e) => setNewDimensions(e.target.value)}
                      placeholder="14 ft W x 3 ft H"
                      className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700">Materials / Specs</label>
                  <input
                    type="text"
                    value={newMaterials}
                    onChange={(e) => setNewMaterials(e.target.value)}
                    placeholder="Aluminum returns, Samsung LED"
                    className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700">
                    Project Description
                  </label>
                  <textarea
                    rows={2}
                    value={newSummary}
                    onChange={(e) => setNewSummary(e.target.value)}
                    placeholder="Short overview of fabrication & installation..."
                    className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded border border-slate-300 bg-slate-100 px-3 py-2 font-semibold text-slate-800 hover:bg-slate-200">
                    <ImagePlus className="h-4 w-4 text-blue-700" />
                    {newImageDataUrl ? "Photo Selected (Ready)" : "Upload Project Photo (Optional)"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProjectImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {projectSuccessMsg && (
                  <div className="rounded bg-emerald-50 p-2.5 font-semibold text-emerald-700">
                    {projectSuccessMsg}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded bg-blue-700 py-2.5 text-xs font-bold text-white hover:bg-blue-800"
                >
                  Publish Project to Live Gallery
                </button>
              </div>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="flex flex-col items-start gap-4 rounded-xl border border-slate-200 bg-white p-3 shadow-xs sm:flex-row sm:items-center"
                >
                  <div className="w-full shrink-0 overflow-hidden rounded sm:w-36">
                    <ProjectVisual project={proj} className="h-24 w-full" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold text-blue-700">{proj.categoryLabel}</div>
                    <div className="truncate text-sm font-bold text-slate-950">{proj.title}</div>
                    <div className="text-xs text-slate-500">
                      {proj.location} | {proj.dimensions}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleProjectFeatured(proj.id)}
                      title="Toggle Featured on Home Page"
                      className={`cursor-pointer rounded border p-2 text-xs ${
                        proj.featured
                          ? "border-amber-400 bg-amber-50 text-amber-600"
                          : "border-slate-300 text-slate-400"
                      }`}
                    >
                      <Star className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProject(proj.id)}
                      title="Delete Project"
                      className="cursor-pointer rounded border border-rose-200 p-2 text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PRICING FORMULA SETTINGS */}
        {activeTab === "pricing" && (
          <div className="mt-8 max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-950">
              Dynamic Estimate Formula &amp; Deposit Configuration
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Changes made here immediately update the live Customizer calculator and Deposit
              Checkout.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Queue Reservation Deposit ($ USD)
                </label>
                <input
                  type="number"
                  value={pricing.depositAmount}
                  onChange={(e) => {
                    updatePricing({ ...pricing, depositAmount: Number(e.target.value) || 250 });
                    setPricingSavedToast(true);
                  }}
                  className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Installation Allowance ($ USD)
                </label>
                <input
                  type="number"
                  value={pricing.installEstimateFlat}
                  onChange={(e) => {
                    updatePricing({
                      ...pricing,
                      installEstimateFlat: Number(e.target.value) || 0,
                    });
                    setPricingSavedToast(true);
                  }}
                  className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="text-xs font-bold tracking-wider text-slate-600 uppercase">
                Per-Category Base &amp; Square-Foot Rates
              </div>
              {SIGN_TYPES.map((st) => {
                const rate = pricing.rates[st.slug];
                return (
                  <div
                    key={st.slug}
                    className="grid items-center gap-3 rounded border border-slate-200 bg-slate-50/70 p-3 sm:grid-cols-3"
                  >
                    <div className="text-xs font-bold text-slate-900">{st.name}</div>
                    <div>
                      <label className="block text-[10px] text-slate-500">Base Price ($)</label>
                      <input
                        type="number"
                        value={rate.basePrice}
                        onChange={(e) => {
                          updatePricing({
                            ...pricing,
                            rates: {
                              ...pricing.rates,
                              [st.slug]: {
                                ...rate,
                                basePrice: Number(e.target.value) || 0,
                              },
                            },
                          });
                          setPricingSavedToast(true);
                        }}
                        className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-500">Rate / Sq Ft ($)</label>
                      <input
                        type="number"
                        value={rate.ratePerSqFt}
                        onChange={(e) => {
                          updatePricing({
                            ...pricing,
                            rates: {
                              ...pricing.rates,
                              [st.slug]: {
                                ...rate,
                                ratePerSqFt: Number(e.target.value) || 0,
                              },
                            },
                          });
                          setPricingSavedToast(true);
                        }}
                        className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-900"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {pricingSavedToast && (
              <div className="mt-4 rounded bg-emerald-50 p-3 text-xs font-semibold text-emerald-700">
                Pricing formula updated live across the Customizer and Checkout pages.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Dispatch Formal Quote Modal */}
      {quoteModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleDispatchFormalQuote}
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-950">
                Dispatch Formal Quote - {quoteModalOrder.id}
              </h3>
              <button
                type="button"
                onClick={() => setQuoteModalOrder(null)}
                className="text-slate-400 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <p className="text-slate-600">
                Sending formal engineering &amp; fabrication quote to{" "}
                <strong className="text-slate-900">{quoteModalOrder.email}</strong> (
                {quoteModalOrder.companyName}).
              </p>
              <div>
                <label className="block font-semibold text-slate-700">
                  Final Quoted Total ($ USD)
                </label>
                <input
                  type="number"
                  required
                  value={quoteAmountInput}
                  onChange={(e) => setQuoteAmountInput(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900"
                />
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setQuoteModalOrder(null)}
                  className="rounded border border-slate-300 px-4 py-2 font-semibold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded bg-blue-700 px-4 py-2 font-bold text-white hover:bg-blue-800"
                >
                  Send Formal Quote
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
