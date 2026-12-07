"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  Download,
  ImagePlus,
  Info,
  Lock,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useVcg } from "@/context/VcgContext";
import { calculateEstimate, COMPANY_INFO, SIGN_TYPES, SignCategorySlug } from "@/lib/vcg-data";

const FONT_OPTIONS = [
  { id: "Oswald", label: "Oswald (Architectural)", css: "'Oswald', sans-serif" },
  { id: "Montserrat", label: "Montserrat (Modern Commercial)", css: "'Montserrat', sans-serif" },
  { id: "Plus Jakarta Sans", label: "Plus Jakarta (Clean Geometric)", css: "'Plus Jakarta Sans', sans-serif" },
  { id: "Impact", label: "Impact Block (High Visibility)", css: "Impact, Haettenschweiler, sans-serif" },
  { id: "Georgia", label: "Georgia Serif (Classic Estate)", css: "Georgia, serif" },
];

const PALETTE_OPTIONS = [
  {
    id: "chrome-royal",
    name: "Brushed Chrome & Royal Blue",
    panelBg: "#0f172a",
    border: "#e2e8f0",
    text: "#ffffff",
    subtext: "#93c5fd",
    glow: "#2563eb",
    accentBar: "#ea580c",
  },
  {
    id: "chrome-black-orange",
    name: "Obsidian Chrome & Orange Pop",
    panelBg: "#090b0f",
    border: "#cbd5e1",
    text: "#f8fafc",
    subtext: "#fb923c",
    glow: "#cbd5e1",
    accentBar: "#ea580c",
  },
  {
    id: "white-royal",
    name: "Architectural White & Royal Blue",
    panelBg: "#f8fafc",
    border: "#1e3a8a",
    text: "#1d4ed8",
    subtext: "#0f172a",
    glow: "#60a5fa",
    accentBar: "#1d4ed8",
  },
  {
    id: "royal-solid",
    name: "Full Royal Blue & Chrome Trim",
    panelBg: "#1e3a8a",
    border: "#e2e8f0",
    text: "#ffffff",
    subtext: "#dbeafe",
    glow: "#93c5fd",
    accentBar: "#ea580c",
  },
];

const MOUNTING_STYLES = [
  "Flush Direct-to-Fascia (170+ MPH Spec)",
  "Aluminum Raceway Mount",
  "Masonry Plinth Monument",
  "Highway Billboard / Pole Cabinet",
  "Marine Hull / Transom Standoffs",
  "Commercial Fleet / Wrap Panel",
];

function CustomizerContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { designVersion, pricing, setPendingDraft } = useVcg();
  const isA = designVersion === "A";

  const initialTypeParam = searchParams.get("type") as SignCategorySlug | null;
  const validInitialType = SIGN_TYPES.some((s) => s.slug === initialTypeParam)
    ? (initialTypeParam as SignCategorySlug)
    : "channel-letters";

  const [signType, setSignType] = useState<SignCategorySlug>(validInitialType);
  const selectedSpec = useMemo(
    () => SIGN_TYPES.find((s) => s.slug === signType) || SIGN_TYPES[0],
    [signType]
  );

  const [signText, setSignText] = useState("APEX COMMERCIAL");
  const [tagline, setTagline] = useState("DESIGN | FABRICATION | LOGISTICS");
  const [fontId, setFontId] = useState(FONT_OPTIONS[0].id);
  const [paletteId, setPaletteId] = useState(PALETTE_OPTIONS[0].id);
  const [mountingStyle, setMountingStyle] = useState(MOUNTING_STYLES[0]);
  const [widthFt, setWidthFt] = useState<number>(selectedSpec.defaultWidthFt);
  const [heightFt, setHeightFt] = useState<number>(selectedSpec.defaultHeightFt);
  const [illumination, setIllumination] = useState<"none" | "front-lit" | "halo-lit">("front-lit");
  const [includeInstall, setIncludeInstall] = useState<boolean>(true);

  const [logoDataUrl, setLogoDataUrl] = useState<string>("");
  const [logoName, setLogoName] = useState<string>("");
  const [logoPosition, setLogoPosition] = useState<"left" | "top" | "none">("left");
  const loadedLogoImgRef = useRef<HTMLImageElement | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Sync sensible defaults when user switches sign type
  const handleSignTypeChange = (nextSlug: SignCategorySlug) => {
    setSignType(nextSlug);
    const spec = SIGN_TYPES.find((s) => s.slug === nextSlug);
    if (spec) {
      setWidthFt(spec.defaultWidthFt);
      setHeightFt(spec.defaultHeightFt);
      if (!spec.illuminationSupport) {
        setIllumination("none");
      } else if (illumination === "none") {
        setIllumination("front-lit");
      }
      if (nextSlug === "monument-signs") setMountingStyle("Masonry Plinth Monument");
      else if (nextSlug === "billboards") setMountingStyle("Highway Billboard / Pole Cabinet");
      else if (nextSlug === "boat-wraps" || nextSlug === "yacht-signs")
        setMountingStyle("Marine Hull / Transom Standoffs");
      else if (nextSlug === "fleet-wraps" || nextSlug === "auto-dealerships")
        setMountingStyle("Commercial Fleet / Wrap Panel");
      else setMountingStyle("Flush Direct-to-Fascia (170+ MPH Spec)");
    }
  };

  const activeFont = FONT_OPTIONS.find((f) => f.id === fontId) || FONT_OPTIONS[0];
  const activePalette = PALETTE_OPTIONS.find((p) => p.id === paletteId) || PALETTE_OPTIONS[0];

  const estimate = useMemo(
    () => calculateEstimate(signType, widthFt, heightFt, illumination, includeInstall, pricing),
    [signType, widthFt, heightFt, illumination, includeInstall, pricing]
  );

  // Load uploaded logo into Image object for canvas drawing
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      setLogoDataUrl(result);
      const img = new Image();
      img.onload = () => {
        loadedLogoImgRef.current = img;
        drawCanvas();
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  const removeLogo = () => {
    setLogoDataUrl("");
    setLogoName("");
    loadedLogoImgRef.current = null;
  };

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;

    // 1. Background architectural backdrop
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, "#0b111c");
    bgGrad.addColorStop(0.5, "#151f30");
    bgGrad.addColorStop(1, "#090d14");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle blueprint grid
    ctx.strokeStyle = "rgba(192, 199, 209, 0.07)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // 2. Sign Frame / Structure geometry depending on signType
    const boxX = 88;
    const boxY = signType === "billboards" ? 56 : 92;
    const boxW = W - 176;
    const boxH = signType === "billboards" ? 236 : 256;

    // Illumination outer halo glow if lit
    ctx.save();
    if (illumination === "halo-lit") {
      ctx.shadowColor = activePalette.glow;
      ctx.shadowBlur = 32;
    } else if (illumination === "front-lit") {
      ctx.shadowColor = "rgba(37, 99, 235, 0.45)";
      ctx.shadowBlur = 20;
    }

    // Main sign substrate panel
    ctx.fillStyle = activePalette.panelBg;
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, signType === "fleet-wraps" ? 18 : 8);
    ctx.fill();
    ctx.restore();

    // Metallic silver trim border
    ctx.strokeStyle = activePalette.border;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, signType === "fleet-wraps" ? 18 : 8);
    ctx.stroke();

    // Accent strip
    ctx.fillStyle = activePalette.accentBar;
    ctx.fillRect(boxX + 18, boxY + 18, 96, 5);

    // Structural pedestal for Monument or Pylon
    if (signType === "monument-signs") {
      ctx.fillStyle = "#475569";
      ctx.fillRect(boxX + 26, boxY + boxH, boxW - 52, 42);
      ctx.fillStyle = "#334155";
      ctx.fillRect(boxX + 12, boxY + boxH + 42, boxW - 24, 16);
    } else if (signType === "billboards") {
      ctx.fillStyle = "#64748b";
      ctx.fillRect(W / 2 - 70, boxY + boxH, 24, 118);
      ctx.fillRect(W / 2 + 46, boxY + boxH, 24, 118);
    } else if (signType === "fleet-wraps" || signType === "boat-wraps") {
      // Wheel wells visual cue
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(boxX + 120, boxY + boxH + 6, 30, 0, Math.PI * 2);
      ctx.arc(boxX + boxW - 120, boxY + boxH + 6, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 4;
      ctx.stroke();
    }

    // 3. Draw Uploaded Logo + Business Text
    const hasLogo = Boolean(loadedLogoImgRef.current && logoPosition !== "none");
    const mainText = (signText || "YOUR BUSINESS").toUpperCase();
    const subText = (tagline || "").toUpperCase();

    ctx.save();
    if (illumination !== "none") {
      ctx.shadowColor = activePalette.glow;
      ctx.shadowBlur = illumination === "halo-lit" ? 24 : 14;
    }

    let textCenterX = W / 2;
    let mainTextY = boxY + boxH / 2 + (subText ? -4 : 12);

    if (hasLogo && loadedLogoImgRef.current) {
      const img = loadedLogoImgRef.current;
      const maxLogoSize = logoPosition === "left" ? 86 : 64;
      const ratio = Math.min(maxLogoSize / img.width, maxLogoSize / img.height);
      const drawW = img.width * ratio;
      const drawH = img.height * ratio;

      if (logoPosition === "left") {
        const logoX = boxX + 42;
        const logoY = boxY + (boxH - drawH) / 2;
        ctx.drawImage(img, logoX, logoY, drawW, drawH);
        textCenterX = boxX + 42 + drawW + (boxW - 42 - drawW) / 2;
      } else if (logoPosition === "top") {
        const logoX = W / 2 - drawW / 2;
        const logoY = boxY + 28;
        ctx.drawImage(img, logoX, logoY, drawW, drawH);
        mainTextY = boxY + 132;
      }
    }

    // Auto-fit font size so long business names stay inside the sign panel
    const maxTextWidth = hasLogo && logoPosition === "left" ? boxW - 185 : boxW - 64;
    let fontSize = 54;
    ctx.font = `800 ${fontSize}px ${activeFont.css}`;
    while (ctx.measureText(mainText).width > maxTextWidth && fontSize > 22) {
      fontSize -= 2;
      ctx.font = `800 ${fontSize}px ${activeFont.css}`;
    }

    ctx.fillStyle = activePalette.text;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(mainText, textCenterX, mainTextY);

    if (subText) {
      ctx.shadowBlur = 0;
      ctx.font = `700 15px 'Inter', sans-serif`;
      ctx.fillStyle = activePalette.subtext;
      ctx.fillText(subText, textCenterX, mainTextY + fontSize * 0.58 + 10, maxTextWidth);
    }
    ctx.restore();

    // 4. Dimension Callout Guides
    ctx.strokeStyle = "rgba(147, 197, 253, 0.7)";
    ctx.lineWidth = 1.5;
    // Top width guide
    ctx.beginPath();
    ctx.moveTo(boxX, boxY - 22);
    ctx.lineTo(boxX + boxW, boxY - 22);
    ctx.stroke();
    ctx.fillStyle = "#93c5fd";
    ctx.font = "600 12px 'Inter', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`WIDTH: ${widthFt} FT (${Math.round(widthFt * 12)} IN)`, W / 2, boxY - 30);

    // Side height guide
    ctx.save();
    ctx.translate(boxX - 24, boxY + boxH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(`HEIGHT: ${heightFt} FT`, 0, 0);
    ctx.restore();

    // Bottom spec strip inside canvas
    ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
    ctx.fillRect(0, H - 34, W, 34);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 11px 'Inter', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(
      `SPEC: ${selectedSpec.name.toUpperCase()}  |  ${mountingStyle.toUpperCase()}  |  LIGHTING: ${illumination.toUpperCase()}`,
      20,
      H - 13
    );

    // 5. MANDATORY PROTECTIVE DIAGONAL WATERMARK (Baked directly into canvas pixels)
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-Math.PI / 7);
    ctx.font = "900 26px 'Inter', sans-serif";
    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    ctx.textAlign = "center";
    const watermarkText = "PREVIEW ONLY - VCG PRINTING & SIGNS";
    for (let row = -3; row <= 3; row++) {
      for (let col = -1; col <= 1; col++) {
        ctx.fillText(watermarkText, col * 420, row * 82);
      }
    }
    ctx.restore();
  };

  useEffect(() => {
    drawCanvas();
  });

  const handleDownloadWatermarkedProof = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `VCG-Watermarked-Proof-${signText.replace(/\s+/g, "-") || "Sign"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const handleProceedToDeposit = () => {
    const canvas = canvasRef.current;
    const previewUrl = canvas ? canvas.toDataURL("image/png") : "";

    setPendingDraft({
      signType,
      signTypeLabel: selectedSpec.name,
      signText,
      tagline,
      fontName: activeFont.label,
      paletteName: activePalette.name,
      mountingStyle,
      widthFt,
      heightFt,
      illumination,
      includeInstallEstimate: includeInstall,
      estimatedLow: estimate.low,
      estimatedHigh: estimate.high,
      watermarkedPreviewUrl: previewUrl,
      uploadedLogoUrl: logoDataUrl || undefined,
      uploadedLogoName: logoName || undefined,
    });

    router.push("/checkout");
  };

  return (
    <div className={isA ? "bg-white py-12 text-slate-900" : "bg-[#f4f7fb] py-12 text-slate-900"}>
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded bg-blue-50 px-3 py-1 text-xs font-bold tracking-widest text-blue-700 uppercase ring-1 ring-blue-200">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive 2D Sign Studio
            </div>
            <h1
              className={`mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl ${
                isA ? "font-display-a uppercase" : "font-display-b"
              }`}
            >
              Interactive Sign Customizer &amp; Dynamic Price Estimator
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Lock className="h-4 w-4 text-blue-700" />
            Protected with live diagonal proof watermark
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* LEFT CONTROLS PANEL */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-sm font-bold tracking-wider text-slate-950 uppercase">
                1. Sign Specifications &amp; Copy
              </h2>

              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold tracking-wider text-slate-700 uppercase">
                    Sign Type
                  </label>
                  <select
                    value={signType}
                    onChange={(e) => handleSignTypeChange(e.target.value as SignCategorySlug)}
                    className="mt-1.5 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 outline-none focus:border-blue-600"
                  >
                    {SIGN_TYPES.map((st) => (
                      <option key={st.slug} value={st.slug}>
                        {st.name} (Base ${pricing.rates[st.slug].basePrice.toLocaleString()})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider opacity-80">
                    Business Name / Primary Sign Copy
                  </label>
                  <input
                    type="text"
                    maxLength={32}
                    value={signText}
                    onChange={(e) => setSignText(e.target.value)}
                    placeholder="Enter business name..."
                    className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-wider text-slate-700 uppercase">
                    Secondary Line / Tagline (Optional)
                  </label>
                  <input
                    type="text"
                    maxLength={44}
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    placeholder="e.g. COMMERCIAL LOGISTICS | SUITE 200"
                    className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-slate-700 uppercase">
                      Font Style
                    </label>
                    <select
                      value={fontId}
                      onChange={(e) => setFontId(e.target.value)}
                      className="mt-1.5 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 outline-none focus:border-blue-600"
                    >
                      {FONT_OPTIONS.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-wider text-slate-700 uppercase">
                      Mounting / Structure
                    </label>
                    <select
                      value={mountingStyle}
                      onChange={(e) => setMountingStyle(e.target.value)}
                      className="mt-1.5 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 outline-none focus:border-blue-600"
                    >
                      {MOUNTING_STYLES.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Color Palette Swatches */}
                <div>
                  <label className="block text-xs font-semibold tracking-wider text-slate-700 uppercase">
                    Color Palette
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {PALETTE_OPTIONS.map((pal) => (
                      <button
                        key={pal.id}
                        type="button"
                        onClick={() => setPaletteId(pal.id)}
                        className={`flex cursor-pointer items-center gap-2 rounded border p-2 text-left text-xs font-semibold transition ${
                          paletteId === pal.id
                            ? "border-blue-600 bg-blue-50 text-blue-900 ring-1 ring-blue-600"
                            : "border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-400"
                        }`}
                      >
                        <span
                          className="h-5 w-5 shrink-0 rounded border border-slate-400"
                          style={{ backgroundColor: pal.panelBg }}
                        />
                        <span className="line-clamp-1">{pal.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Logo Upload */}
                <div className="rounded border border-dashed border-slate-600/60 p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Upload Company Logo
                    </span>
                    {logoDataUrl && (
                      <button
                        type="button"
                        onClick={removeLogo}
                        className="inline-flex cursor-pointer items-center gap-1 text-xs text-rose-400 hover:underline"
                      >
                        <Trash2 className="h-3 w-3" /> Remove
                      </button>
                    )}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-500">
                      <ImagePlus className="h-3.5 w-3.5" />
                      {logoDataUrl ? "Change Logo" : "Upload PNG / JPG / SVG"}
                      <input
                        type="file"
                        accept="image/*,.svg"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </label>
                    {logoName && (
                      <span className="max-w-[170px] truncate text-xs text-slate-400">
                        {logoName}
                      </span>
                    )}
                  </div>
                  {logoDataUrl && (
                    <div className="mt-3 flex items-center gap-2 text-xs">
                      <span className="opacity-75">Placement:</span>
                      {(["left", "top", "none"] as const).map((pos) => (
                        <button
                          key={pos}
                          type="button"
                          onClick={() => setLogoPosition(pos)}
                          className={`cursor-pointer rounded px-2 py-0.5 font-semibold capitalize ${
                            logoPosition === pos
                              ? "bg-blue-600 text-white"
                              : "bg-slate-700/40 text-slate-300"
                          }`}
                        >
                          {pos}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* DYNAMIC PRICE CALCULATOR BOX */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2">
                <Calculator className="h-4 w-4 text-blue-700" />
                <h2 className="text-sm font-bold tracking-wider text-slate-950 uppercase">
                  2. Dimensions &amp; Dynamic Budget Estimator
                </h2>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Width (Feet)</label>
                  <input
                    type="number"
                    min={2}
                    max={40}
                    step={0.5}
                    value={widthFt}
                    onChange={(e) => setWidthFt(Number(e.target.value) || 2)}
                    className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Height (Feet)</label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    step={0.5}
                    value={heightFt}
                    onChange={(e) => setHeightFt(Number(e.target.value) || 1)}
                    className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-xs font-semibold text-slate-700">
                  Illumination Option
                </label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {[
                    { id: "none", label: "Non-Lit" },
                    { id: "front-lit", label: "Front-Lit LED" },
                    { id: "halo-lit", label: "Halo-Lit LED" },
                  ].map((opt) => {
                    const disabled = !selectedSpec.illuminationSupport && opt.id !== "none";
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={disabled}
                        onClick={() => setIllumination(opt.id as "none" | "front-lit" | "halo-lit")}
                        className={`cursor-pointer rounded border px-2 py-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                          illumination === opt.id
                            ? "border-blue-700 bg-blue-700 text-white"
                            : "border-slate-300 bg-slate-50 text-slate-700 hover:border-slate-500"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={includeInstall}
                  onChange={(e) => setIncludeInstall(e.target.checked)}
                  className="h-4 w-4 accent-blue-700"
                />
                Include preliminary installation &amp; permit allowance (+$
                {pricing.installEstimateFlat})
              </label>
            </div>
          </div>

          {/* RIGHT LIVE CANVAS & ESTIMATE SUMMARY */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold tracking-widest text-blue-700 uppercase">
                    Live 2D Proof Canvas
                  </span>
                  <h2 className="text-base font-bold text-slate-950">
                    {selectedSpec.name} - {estimate.sqFt} sq ft
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadWatermarkedProof}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-100"
                >
                  <Download className="h-3.5 w-3.5" />
                  Save Watermarked Proof
                </button>
              </div>

              {/* Protective Canvas Container (blocks context menu right-click save) */}
              <div
                onContextMenu={(e) => e.preventDefault()}
                className="overflow-hidden rounded-md border border-slate-700 bg-[#090d14] select-none"
              >
                <canvas
                  ref={canvasRef}
                  width={840}
                  height={460}
                  className="h-auto w-full"
                />
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                <Info className="h-4 w-4 shrink-0 text-blue-500" />
                Rendered directly in your browser. Unwatermarked production art is prepared by{" "}
                {COMPANY_INFO.name} after queue deposit confirmation.
              </div>
            </div>

            {/* ESTIMATE OUTPUT & DEPOSIT RESERVATION CTA */}
            <div className="rounded-lg border border-blue-500/40 bg-gradient-to-br from-[#0f172a] via-[#131d33] to-[#0a0d12] p-6 text-white shadow-xl">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <div className="text-xs font-bold tracking-[0.2em] text-blue-300 uppercase">
                    Preliminary Budget Estimate
                  </div>
                  <div className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">
                    ${estimate.low.toLocaleString()} - ${estimate.high.toLocaleString()}{" "}
                    <span className="text-base font-semibold text-slate-300">USD</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-300">
                    Area: {estimate.sqFt} sq ft ({widthFt}&apos; x {heightFt}&apos;) |{" "}
                    {illumination === "none" ? "Non-Illuminated" : illumination.toUpperCase()}
                  </div>
                </div>

                <div className="rounded-md border border-blue-400/30 bg-blue-950/60 px-5 py-3.5 text-center">
                  <div className="text-[11px] font-bold tracking-wider text-blue-200 uppercase">
                    Queue Reservation Deposit
                  </div>
                  <div className="mt-0.5 text-2xl font-black text-white">
                    ${pricing.depositAmount}.00
                  </div>
                  <div className="text-[11px] text-blue-300">Applied toward final invoice</div>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded border border-amber-400/30 bg-amber-950/35 p-3 text-xs text-amber-100">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>
                  <strong>Preliminary Estimate Disclaimer:</strong> Online calculations are budget
                  estimates only. Your final formal quote is issued after VCG staff review your
                  uploaded logo, building facade/site specs, and municipal permitting requirements.
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-slate-300">
                  Accepts <strong>Stripe (Card / Apple Pay / Google Pay)</strong>,{" "}
                  <strong>PayPal</strong> &amp; <strong>Zelle</strong>
                </div>
                <button
                  type="button"
                  onClick={handleProceedToDeposit}
                  className="inline-flex cursor-pointer items-center gap-2 rounded bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-blue-500"
                >
                  Reserve Queue Slot (${pricing.depositAmount} Deposit)
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CustomizerPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-sm text-slate-400">
          Loading Interactive Sign Customizer...
        </div>
      }
    >
      <CustomizerContent />
    </Suspense>
  );
}
