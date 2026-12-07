"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  DEFAULT_PRICING_FORMULA,
  DesignVersion,
  GalleryProject,
  INITIAL_GALLERY_PROJECTS,
  INITIAL_ORDERS,
  OrderStatus,
  OrderSubmission,
  PricingFormula,
  SignCategorySlug,
} from "@/lib/vcg-data";

export interface CustomizerDraft {
  signType: SignCategorySlug;
  signTypeLabel: string;
  signText: string;
  tagline: string;
  fontName: string;
  paletteName: string;
  mountingStyle: string;
  widthFt: number;
  heightFt: number;
  illumination: "none" | "front-lit" | "halo-lit";
  includeInstallEstimate: boolean;
  estimatedLow: number;
  estimatedHigh: number;
  watermarkedPreviewUrl: string;
  uploadedLogoUrl?: string;
  uploadedLogoName?: string;
}

interface VcgContextValue {
  designVersion: DesignVersion;
  setDesignVersion: (v: DesignVersion) => void;
  projects: GalleryProject[];
  addProject: (project: GalleryProject) => void;
  deleteProject: (id: string) => void;
  toggleProjectFeatured: (id: string) => void;
  pricing: PricingFormula;
  updatePricing: (next: PricingFormula) => void;
  orders: OrderSubmission[];
  addOrder: (order: OrderSubmission) => void;
  updateOrderStatus: (id: string, status: OrderStatus, formalQuoteAmount?: number) => void;
  pendingDraft: CustomizerDraft | null;
  setPendingDraft: (draft: CustomizerDraft | null) => void;
  resetDemoData: () => void;
}

const VcgContext = createContext<VcgContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  version: "vcg_demo_design_version_v3",
  projects: "vcg_demo_projects_v3",
  pricing: "vcg_demo_pricing_v3",
  orders: "vcg_demo_orders_v3",
  draft: "vcg_demo_customizer_draft_v3",
};

export function VcgProvider({ children }: { children: React.ReactNode }) {
  const [designVersion, setDesignVersionState] = useState<DesignVersion>("A");
  const [projects, setProjects] = useState<GalleryProject[]>(INITIAL_GALLERY_PROJECTS);
  const [pricing, setPricing] = useState<PricingFormula>(DEFAULT_PRICING_FORMULA);
  const [orders, setOrders] = useState<OrderSubmission[]>(INITIAL_ORDERS);
  const [pendingDraft, setPendingDraftState] = useState<CustomizerDraft | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedVersion = localStorage.getItem(STORAGE_KEYS.version);
      if (savedVersion === "A" || savedVersion === "B") {
        setDesignVersionState(savedVersion);
      }
      const savedProjects = localStorage.getItem(STORAGE_KEYS.projects);
      if (savedProjects) {
        setProjects(JSON.parse(savedProjects));
      }
      const savedPricing = localStorage.getItem(STORAGE_KEYS.pricing);
      if (savedPricing) {
        setPricing(JSON.parse(savedPricing));
      }
      const savedOrders = localStorage.getItem(STORAGE_KEYS.orders);
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
      const savedDraft = localStorage.getItem(STORAGE_KEYS.draft);
      if (savedDraft) {
        setPendingDraftState(JSON.parse(savedDraft));
      }
    } catch {
      // Fall back to default seed data if storage is unavailable
    } finally {
      setHydrated(true);
    }
  }, []);

  const setDesignVersion = (v: DesignVersion) => {
    setDesignVersionState(v);
    if (hydrated) {
      localStorage.setItem(STORAGE_KEYS.version, v);
    }
  };

  const addProject = (project: GalleryProject) => {
    setProjects((prev) => {
      const next = [project, ...prev];
      localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(next));
      return next;
    });
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => {
      const next = prev.filter((p) => p.id !== id);
      localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(next));
      return next;
    });
  };

  const toggleProjectFeatured = (id: string) => {
    setProjects((prev) => {
      const next = prev.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p));
      localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(next));
      return next;
    });
  };

  const updatePricing = (next: PricingFormula) => {
    setPricing(next);
    localStorage.setItem(STORAGE_KEYS.pricing, JSON.stringify(next));
  };

  const addOrder = (order: OrderSubmission) => {
    setOrders((prev) => {
      const next = [order, ...prev];
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(next));
      return next;
    });
  };

  const updateOrderStatus = (id: string, status: OrderStatus, formalQuoteAmount?: number) => {
    setOrders((prev) => {
      const next = prev.map((o) =>
        o.id === id
          ? {
              ...o,
              status,
              ...(formalQuoteAmount !== undefined ? { formalQuoteAmount } : {}),
            }
          : o
      );
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(next));
      return next;
    });
  };

  const setPendingDraft = (draft: CustomizerDraft | null) => {
    setPendingDraftState(draft);
    if (draft) {
      try {
        localStorage.setItem(STORAGE_KEYS.draft, JSON.stringify(draft));
      } catch {
        // Ignore quota exceeded if huge image uploaded
      }
    } else {
      localStorage.removeItem(STORAGE_KEYS.draft);
    }
  };

  const resetDemoData = () => {
    setProjects(INITIAL_GALLERY_PROJECTS);
    setPricing(DEFAULT_PRICING_FORMULA);
    setOrders(INITIAL_ORDERS);
    setPendingDraftState(null);
    Object.values(STORAGE_KEYS).forEach((k) => {
      if (k !== STORAGE_KEYS.version) localStorage.removeItem(k);
    });
  };

  return (
    <VcgContext.Provider
      value={{
        designVersion,
        setDesignVersion,
        projects,
        addProject,
        deleteProject,
        toggleProjectFeatured,
        pricing,
        updatePricing,
        orders,
        addOrder,
        updateOrderStatus,
        pendingDraft,
        setPendingDraft,
        resetDemoData,
      }}
    >
      {children}
    </VcgContext.Provider>
  );
}

export function useVcg() {
  const ctx = useContext(VcgContext);
  if (!ctx) {
    throw new Error("useVcg must be used inside VcgProvider");
  }
  return ctx;
}
