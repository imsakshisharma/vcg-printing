export type DesignVersion = "A" | "B";

export type SignCategorySlug =
  | "channel-letters"
  | "monument-signs"
  | "pylon-signs"
  | "dimensional-letters"
  | "fleet-wraps"
  | "interior-ada-signs";

export interface SignTypeSpec {
  slug: SignCategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  heroSummary: string;
  overview: string;
  imageUrl: string;
  basePrice: number;
  ratePerSqFt: number;
  defaultWidthFt: number;
  defaultHeightFt: number;
  illuminationSupport: boolean;
  leadTime: string;
  applications: string[];
  specs: { label: string; value: string }[];
  wpNotes: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  client: string;
  category: SignCategorySlug;
  categoryLabel: string;
  location: string;
  dimensions: string;
  year: string;
  featured: boolean;
  summary: string;
  materials: string;
  illumination: string;
  imageUrl: string;
  imageDataUrl?: string;
  visualStyle: {
    bgPrimary: string;
    bgSecondary: string;
    accentColor: string;
    signText: string;
    subText: string;
    signKind: "channel" | "monument" | "pylon" | "dimensional" | "fleet" | "interior";
  };
}

export interface PricingFormula {
  depositAmount: number;
  illuminationMultiplier: number;
  haloMultiplier: number;
  installEstimateFlat: number;
  rates: Record<SignCategorySlug, { basePrice: number; ratePerSqFt: number }>;
}

export type OrderStatus =
  | "Deposit Paid"
  | "Zelle Pending Verification"
  | "In Proofing"
  | "Formal Quote Sent"
  | "Scheduled for Fabrication";

export interface OrderSubmission {
  id: string;
  createdAt: string;
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  cityState: string;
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
  depositPaid: number;
  paymentMethod: "Stripe (Card / Apple Pay / Google Pay)" | "PayPal" | "Zelle";
  zelleReference?: string;
  status: OrderStatus;
  watermarkedPreviewUrl: string;
  uploadedLogoUrl?: string;
  uploadedLogoName?: string;
  notes?: string;
  formalQuoteAmount?: number;
}

export const SIGN_TYPES: SignTypeSpec[] = [
  {
    slug: "channel-letters",
    name: "Channel Letters",
    shortName: "Channel Letters",
    tagline: "UL-Listed Front-Lit, Halo-Lit and Dual-Lit Storefront Letters",
    heroSummary:
      "CNC-routed aluminum channel letters built for day-and-night storefront visibility on retail centers, medical clinics, and regional chains.",
    overview:
      "Channel letters remain the standard choice for commercial building facades. At VCG Printing, each letter return is formed from heavy-gauge aluminum, wired with waterproof Samsung or Sloan LED modules, and capped with UV-stabilized acrylic faces matched to your Pantone colors.",
    imageUrl: "/images/channel-letters.jpg",
    basePrice: 1250,
    ratePerSqFt: 88,
    defaultWidthFt: 10,
    defaultHeightFt: 2.5,
    illuminationSupport: true,
    leadTime: "14-21 Business Days after Permit Approval",
    applications: [
      "Retail Storefronts and Shopping Plazas",
      "Corporate Offices and Business Parks",
      "Medical Clinics, Dental Offices and Pharmacies",
      "Restaurants, Hotels and Franchise Rollouts",
    ],
    specs: [
      { label: "Letter Returns", value: "0.040 in. or 0.063 in. Pre-Finished Aluminum" },
      { label: "Face Material", value: "3/16 in. Impact-Modified Cast Acrylic + Trim Cap" },
      { label: "Illumination", value: "6500K-7100K UL-Listed Waterproof LED Modules" },
      { label: "Mounting Options", value: "Flush Direct-to-Fascia or Painted Aluminum Raceway" },
      { label: "Compliance", value: "UL 48 Listed and NEC Article 600 Compliant" },
      { label: "Wind Rating", value: "Engineered up to 130 MPH Coastal Wind Loads" },
    ],
    wpNotes: "WordPress CPT: sign_service | Editable via Elementor + ACF Spec Repeater.",
  },
  {
    slug: "monument-signs",
    name: "Monument Signs",
    shortName: "Monument Signs",
    tagline: "Ground-Level Architectural Landmarks Built for Street Visibility",
    heroSummary:
      "Custom masonry, routed aluminum, and lit cabinet monument signs built to anchor entrances at business parks, medical campuses, and residential communities.",
    overview:
      "A ground monument sign establishes clear street-level presence before a visitor reaches your lobby. We build welded steel-frame aluminum cabinets, stone or brick plinth bases, and push-through acrylic graphics finished in automotive-grade polyurethane.",
    imageUrl: "/images/monument-sign.jpg",
    basePrice: 3200,
    ratePerSqFt: 115,
    defaultWidthFt: 8,
    defaultHeightFt: 5,
    illuminationSupport: true,
    leadTime: "3-5 Weeks (Includes Footing Specs)",
    applications: [
      "Corporate Campuses and Industrial Parks",
      "Multi-Tenant Office Complexes",
      "Schools, Churches and Municipal Buildings",
      "Mixed-Use and Master-Planned Communities",
    ],
    specs: [
      { label: "Internal Frame", value: "Welded Structural Steel Tube with Epoxy Primer" },
      { label: "Exterior Cladding", value: "0.090 in. Architectural Aluminum or Masonry Stucco" },
      { label: "Graphics", value: "Routed Push-Through 1/2 in. Acrylic or Pin-Mounted Metal" },
      { label: "Finish", value: "Two-Part Automotive Polyurethane (Matte, Satin or Metallic)" },
      { label: "Footing", value: "Stamped Engineering Concrete Pier Specs Available" },
      { label: "Serviceability", value: "Hinged Internal Access Panels for LED Maintenance" },
    ],
    wpNotes: "WordPress CPT: sign_service | Supports gallery filtering and customizer pre-selection.",
  },
  {
    slug: "pylon-signs",
    name: "Pylon & Pole Signs",
    shortName: "Pylon Signs",
    tagline: "High-Elevation Highway and Corridor Signs for Multi-Tenant Plazas",
    heroSummary:
      "Engineered single-pole and twin-beam pylon structures with replaceable tenant panels and optional digital message boards for highway traffic.",
    overview:
      "Properties along high-speed corridors need vertical reach above trees and traffic. VCG Printing handles structural steel sizing, extruded aluminum cabinet fabrication, polycarbonate tenant faces, and nationwide crane installation.",
    imageUrl: "/images/hero-signage.jpg",
    basePrice: 5800,
    ratePerSqFt: 135,
    defaultWidthFt: 8,
    defaultHeightFt: 12,
    illuminationSupport: true,
    leadTime: "4-6 Weeks (Engineering and Permits)",
    applications: [
      "Highway-Adjacent Retail Plazas",
      "Auto Dealerships and Fuel Stations",
      "Industrial Logistics and Distribution Hubs",
      "Hospitality and Travel Centers",
    ],
    specs: [
      { label: "Structural Support", value: "Schedule 40/80 Steel Pipe or Twin Structural I-Beams" },
      { label: "Cabinet Depth", value: "10 in. to 16 in. Extruded Aluminum Sign Box" },
      { label: "Sign Faces", value: "0.177 in. to 0.250 in. Pan-Formed Polycarbonate or Flex-Face" },
      { label: "Illumination", value: "High-Output Double-Sided LED Retrofit Sticks" },
      { label: "Tenant System", value: "Slide-In Aluminum Divider Retainers for Easy Updates" },
      { label: "Certification", value: "PE-Stamped Wind and Soil Load Calculations Available" },
    ],
    wpNotes: "WordPress CPT: sign_service | Links directly to /customizer?type=pylon-signs.",
  },
  {
    slug: "dimensional-letters",
    name: "Dimensional Letters",
    shortName: "Dimensional Letters",
    tagline: "CNC-Cut Aluminum, Acrylic, Bronze and PVC Architectural Lettering",
    heroSummary:
      "Clean non-illuminated and standoff-mounted 3D lettering fabricated for exterior brick facades, corporate reception walls, and suite entrances.",
    overview:
      "Solid dimensional letters create crisp architectural shadow lines without thick cabinets. Available in brushed aluminum, anodized black, satin brass, and thick cast acrylic, every order ships with a 1:1 paper drill pattern and stainless mounting studs.",
    imageUrl: "/images/dimensional-letters.jpg",
    basePrice: 680,
    ratePerSqFt: 65,
    defaultWidthFt: 6,
    defaultHeightFt: 2,
    illuminationSupport: false,
    leadTime: "7-12 Business Days",
    applications: [
      "Executive Reception and Lobby Feature Walls",
      "Brick, Stone and Concrete Building Facades",
      "Law Firms, Accounting and Healthcare Suites",
      "Retail Interior Brand Walls",
    ],
    specs: [
      { label: "Materials", value: "Waterjet Aluminum (1/4 in. to 1/2 in.), Cast Acrylic, PVC" },
      { label: "Finishes", value: "Brushed Metallic Silver, Matte Black, Custom PMS Paint" },
      { label: "Mounting", value: "Threaded Stainless Studs (Flush or 1/2 in. to 1 in. Standoffs)" },
      { label: "Install Kit", value: "Includes Full-Scale Paper Mounting Pattern and Hardware" },
      { label: "Durability", value: "Non-Rusting Exterior Aluminum and UV Acrylic" },
      { label: "Min. Stroke", value: "Waterjet Cutting Down to 1/4 in. Stroke Width" },
    ],
    wpNotes: "WordPress CPT: sign_service | Fast-turnaround item in WooCommerce deposit flow.",
  },
  {
    slug: "fleet-wraps",
    name: "Commercial Fleet Wraps",
    shortName: "Fleet Wraps",
    tagline: "Turn Service Vans, Box Trucks and Trailers Into Moving Billboards",
    heroSummary:
      "3M and Avery Dennison cast-vinyl commercial wraps engineered for consistent color across a single service van or a 50-vehicle regional fleet.",
    overview:
      "Vehicle wraps deliver lower cost-per-impression than almost any local ad channel. VCG Printing lays out, prints, laminates, and installs full wraps, partial wraps, and USDOT lettering with color-calibrated consistency across every truck and van model.",
    imageUrl: "/images/fleet-wrap.jpg",
    basePrice: 1450,
    ratePerSqFt: 22,
    defaultWidthFt: 14,
    defaultHeightFt: 5,
    illuminationSupport: false,
    leadTime: "5-10 Business Days from Art Sign-Off",
    applications: [
      "HVAC, Plumbing, Electrical and Roofing Vans",
      "Box Trucks, Sprinter Vans and Utility Trailers",
      "Commercial Delivery and Logistics Fleets",
      "Municipal and Campus Service Vehicles",
    ],
    specs: [
      { label: "Vinyl Media", value: "3M IJ180mC-10 or Avery MPI 1105 Cast Air-Release" },
      { label: "Overlaminate", value: "UV Cast Gloss, Satin or Matte Protective Laminate" },
      { label: "Print Resolution", value: "1440 DPI Eco-Solvent / Latex Color-Matched Output" },
      { label: "Expected Lifespan", value: "5-7 Years Outdoor Vertical Exposure" },
      { label: "Compliance", value: "USDOT, MC and Unit Numbering Integration Included" },
      { label: "Warranty", value: "3M MCS / Manufacturer Film and Adhesion Coverage" },
    ],
    wpNotes: "WordPress CPT: sign_service | Uses flat vehicle-panel preview in JS Customizer.",
  },
  {
    slug: "interior-ada-signs",
    name: "Interior & ADA Signage",
    shortName: "Interior & ADA",
    tagline: "Code-Compliant Tactile Braille, Wayfinding and Lobby Plaques",
    heroSummary:
      "Wayfinding directories, reception plaques, and ADA-compliant tactile room signs fabricated to match your interior finishes and pass inspection.",
    overview:
      "Clear interior wayfinding helps visitors navigate multi-floor buildings while meeting local fire marshal and ADA codes. We produce raised tactile/Grade 2 Braille room signs, brushed-aluminum directory boards, and frosted privacy glass graphics.",
    imageUrl: "/images/interior-ada.jpg",
    basePrice: 540,
    ratePerSqFt: 55,
    defaultWidthFt: 5,
    defaultHeightFt: 2,
    illuminationSupport: true,
    leadTime: "7-14 Business Days",
    applications: [
      "Medical Towers and Multi-Floor Clinics",
      "Class-A Office Lobbies and Tenant Suites",
      "Universities, Hotels and Public Venues",
      "New Commercial Construction Code Sign-Off",
    ],
    specs: [
      { label: "ADA Tactile", value: "1/32 in. Raised Photopolymer + Raster Grade 2 Braille" },
      { label: "Substrates", value: "Non-Glare Matte Acrylic, Brushed Aluminum, Phenolic" },
      { label: "Wayfinding", value: "Modular Extruded Aluminum Frames with Changeable Inserts" },
      { label: "Mounting", value: "3M VHB Architectural Tape or Tamper-Resistant Standoffs" },
      { label: "Code Standard", value: "2010 ADA Standards and Local Fire Marshal Compliant" },
      { label: "Finish Match", value: "Custom Metallic and Pantone Architectural Finishes" },
    ],
    wpNotes: "WordPress CPT: sign_service | Manageable via standard WordPress categories.",
  },
];

export const INITIAL_GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: "proj-01",
    title: "Apex Logistics Regional Hub - Front-Lit Channel Set",
    client: "Apex Freight & Logistics",
    category: "channel-letters",
    categoryLabel: "Channel Letters",
    location: "Dallas, TX",
    dimensions: "18 ft W x 3.2 ft H",
    year: "2026",
    featured: true,
    summary:
      "Raceway-mounted 38-inch front-lit LED channel letters with brushed silver returns and royal blue acrylic faces for highway frontage.",
    materials: "0.063 in. Aluminum Returns, 3/16 in. Cast Acrylic, Silver Trim Cap",
    illumination: "Front-Lit 6500K High-Output LED",
    imageUrl: "/images/hero-signage.jpg",
    visualStyle: {
      bgPrimary: "#0f172a",
      bgSecondary: "#1e293b",
      accentColor: "#2563eb",
      signText: "APEX LOGISTICS",
      subText: "REGIONAL DISTRIBUTION HUB",
      signKind: "channel",
    },
  },
  {
    id: "proj-02",
    title: "Meridian Medical Plaza - Architectural Monument",
    client: "Meridian Healthcare Properties",
    category: "monument-signs",
    categoryLabel: "Monument Signs",
    location: "Charlotte, NC",
    dimensions: "10 ft W x 6 ft H",
    year: "2026",
    featured: true,
    summary:
      "Double-sided aluminum monument featuring satin charcoal cladding, metallic silver reveal bands, and push-through lit tenant plaques.",
    materials: "Welded Steel Core, 0.090 in. Aluminum Cladding, 1/2 in. Push-Through Acrylic",
    illumination: "Internal LED Face-Lit Push-Through",
    imageUrl: "/images/monument-sign.jpg",
    visualStyle: {
      bgPrimary: "#111827",
      bgSecondary: "#334155",
      accentColor: "#3b82f6",
      signText: "MERIDIAN",
      subText: "MEDICAL PLAZA | SUITE 100-400",
      signKind: "monument",
    },
  },
  {
    id: "proj-03",
    title: "Crossroads Commerce Center - 24 ft Corridor Pylon",
    client: "Crossroads Commercial Realty",
    category: "pylon-signs",
    categoryLabel: "Pylon Signs",
    location: "Columbus, OH",
    dimensions: "9 ft W x 24 ft H",
    year: "2025",
    featured: true,
    summary:
      "Twin-steel structural pylon sign with brushed aluminum pole covers, royal blue header cabinet, and six interchangeable tenant panels.",
    materials: "Structural Steel I-Beams, Extruded Aluminum Cabinet, Lexan Faces",
    illumination: "Double-Sided Internal LED Cabinets",
    imageUrl: "/images/hero-signage.jpg",
    visualStyle: {
      bgPrimary: "#090d16",
      bgSecondary: "#1e3a8a",
      accentColor: "#cbd5e1",
      signText: "CROSSROADS",
      subText: "COMMERCE CENTER | 6 TENANTS",
      signKind: "pylon",
    },
  },
  {
    id: "proj-04",
    title: "Vanguard Capital - Brushed Aluminum Lobby Wall",
    client: "Vanguard Capital Partners",
    category: "dimensional-letters",
    categoryLabel: "Dimensional Letters",
    location: "Chicago, IL",
    dimensions: "7.5 ft W x 2.2 ft H",
    year: "2026",
    featured: false,
    summary:
      "Waterjet-cut 3/8 in. solid brushed aluminum dimensional letters and crest emblem pin-mounted with 1/2 in. satin standoffs on a slate wall.",
    materials: "3/8 in. Waterjet Brushed Aluminum, Stainless Standoffs",
    illumination: "Overhead Architectural Track Wash (Non-Illuminated)",
    imageUrl: "/images/dimensional-letters.jpg",
    visualStyle: {
      bgPrimary: "#18181b",
      bgSecondary: "#27272a",
      accentColor: "#e2e8f0",
      signText: "VANGUARD",
      subText: "CAPITAL PARTNERS",
      signKind: "dimensional",
    },
  },
  {
    id: "proj-05",
    title: "Ironclad Mechanical - 14-Van Commercial Fleet Rollout",
    client: "Ironclad HVAC & Mechanical",
    category: "fleet-wraps",
    categoryLabel: "Fleet Wraps",
    location: "Phoenix, AZ",
    dimensions: "14 ft x 5.5 ft Cargo Panel",
    year: "2026",
    featured: true,
    summary:
      "Full 3M IJ180mC fleet wrap package across 14 Ford Transit high-roof vans with royal blue stripes, silver accents, and USDOT decals.",
    materials: "3M IJ180mC Cast Vinyl + 8518 Gloss Overlaminate",
    illumination: "High-Visibility Reflective Rear Chevron",
    imageUrl: "/images/fleet-wrap.jpg",
    visualStyle: {
      bgPrimary: "#0f172a",
      bgSecondary: "#1d4ed8",
      accentColor: "#cbd5e1",
      signText: "IRONCLAD",
      subText: "COMMERCIAL HVAC | 24/7 FLEET",
      signKind: "fleet",
    },
  },
  {
    id: "proj-06",
    title: "Northstar Financial - Halo-Lit Reverse Channel Letters",
    client: "Northstar Credit Union",
    category: "channel-letters",
    categoryLabel: "Channel Letters",
    location: "Minneapolis, MN",
    dimensions: "14 ft W x 2.8 ft H",
    year: "2025",
    featured: false,
    summary:
      "Reverse-lit stainless steel channel letters painted matte black, standoff-mounted 1.5 inches from stone fascia for a warm-white halo.",
    materials: "304 Stainless Steel Returns, Matte Black Finish, Polycarbonate Backs",
    illumination: "Halo-Lit 4000K Architectural LED",
    imageUrl: "/images/channel-letters.jpg",
    visualStyle: {
      bgPrimary: "#1c1917",
      bgSecondary: "#292524",
      accentColor: "#93c5fd",
      signText: "NORTHSTAR",
      subText: "FINANCIAL GROUP",
      signKind: "channel",
    },
  },
  {
    id: "proj-07",
    title: "Beacon Surgical Tower - ADA and Wayfinding Suite",
    client: "Beacon Health System",
    category: "interior-ada-signs",
    categoryLabel: "Interior & ADA",
    location: "Atlanta, GA",
    dimensions: "184 Interior Plaques",
    year: "2026",
    featured: false,
    summary:
      "Complete interior wayfinding package including brushed silver directory pylons, tactile Braille room suites, and frosted glass graphics.",
    materials: "Matte Non-Glare Acrylic, Brushed Aluminum Backplates, Grade 2 Braille",
    illumination: "Non-Illuminated Code Compliant",
    imageUrl: "/images/interior-ada.jpg",
    visualStyle: {
      bgPrimary: "#1e293b",
      bgSecondary: "#0f172a",
      accentColor: "#60a5fa",
      signText: "SUITE 320",
      subText: "CARDIOLOGY & DIAGNOSTICS",
      signKind: "interior",
    },
  },
  {
    id: "proj-08",
    title: "Summit Industrial Park - Double-Face Monument",
    client: "Summit Development Corp",
    category: "monument-signs",
    categoryLabel: "Monument Signs",
    location: "Denver, CO",
    dimensions: "12 ft W x 5.5 ft H",
    year: "2025",
    featured: false,
    summary:
      "Heavy-duty monument with royal blue aluminum top cap, silver metallic lettering, and textured masonry base rated for high-wind zones.",
    materials: "Aluminum Cabinet, Textured Masonry Base, Dimensional Metal Copy",
    illumination: "External Ground LED Floodlight Ready",
    imageUrl: "/images/monument-sign.jpg",
    visualStyle: {
      bgPrimary: "#0f172a",
      bgSecondary: "#475569",
      accentColor: "#2563eb",
      signText: "SUMMIT PARK",
      subText: "INDUSTRIAL & TECH CORRIDOR",
      signKind: "monument",
    },
  },
];

export const DEFAULT_PRICING_FORMULA: PricingFormula = {
  depositAmount: 250,
  illuminationMultiplier: 1.28,
  haloMultiplier: 1.38,
  installEstimateFlat: 650,
  rates: {
    "channel-letters": { basePrice: 1250, ratePerSqFt: 88 },
    "monument-signs": { basePrice: 3200, ratePerSqFt: 115 },
    "pylon-signs": { basePrice: 5800, ratePerSqFt: 135 },
    "dimensional-letters": { basePrice: 680, ratePerSqFt: 65 },
    "fleet-wraps": { basePrice: 1450, ratePerSqFt: 22 },
    "interior-ada-signs": { basePrice: 540, ratePerSqFt: 55 },
  },
};

export const INITIAL_ORDERS: OrderSubmission[] = [
  {
    id: "VCG-2026-1042",
    createdAt: "2026-12-01 10:14 AM",
    customerName: "Marcus Vance",
    companyName: "Vance Tooling Corp",
    email: "mvance@vancetooling.com",
    phone: "(214) 555-0194",
    cityState: "Fort Worth, TX",
    signType: "channel-letters",
    signTypeLabel: "Channel Letters",
    signText: "VANCE TOOLING",
    tagline: "CNC AEROSPACE MANUFACTURING",
    fontName: "Oswald",
    paletteName: "Royal Blue & Metallic Silver",
    mountingStyle: "Flush Mount",
    widthFt: 12,
    heightFt: 2.5,
    illumination: "front-lit",
    includeInstallEstimate: true,
    estimatedLow: 5340,
    estimatedHigh: 6140,
    depositPaid: 250,
    paymentMethod: "Stripe (Card / Apple Pay / Google Pay)",
    status: "In Proofing",
    watermarkedPreviewUrl: "",
    uploadedLogoName: "vance-crest-vector.svg",
    notes: "Building fascia is corrugated dark gray steel; need raceway quote alternative too.",
  },
  {
    id: "VCG-2026-1043",
    createdAt: "2026-12-02 03:42 PM",
    customerName: "Elena Rostova",
    companyName: "Oakridge Dental Specialists",
    email: "office@oakridgedental.org",
    phone: "(704) 555-0138",
    cityState: "Charlotte, NC",
    signType: "monument-signs",
    signTypeLabel: "Monument Signs",
    signText: "OAKRIDGE DENTAL",
    tagline: "IMPLANT & COSMETIC CARE",
    fontName: "Montserrat",
    paletteName: "Obsidian Black & Brushed Silver",
    mountingStyle: "Masonry Plinth Monument",
    widthFt: 8,
    heightFt: 5,
    illumination: "halo-lit",
    includeInstallEstimate: true,
    estimatedLow: 10980,
    estimatedHigh: 12650,
    depositPaid: 250,
    paymentMethod: "Zelle",
    zelleReference: "ZELLE-BOA-8849201",
    status: "Zelle Pending Verification",
    watermarkedPreviewUrl: "",
    uploadedLogoName: "oakridge-logo.png",
    notes: "Customer paid $250 via Bank of America Zelle. Awaiting staff confirmation.",
  },
  {
    id: "VCG-2026-1044",
    createdAt: "2026-12-03 09:05 AM",
    customerName: "Derrick Cole",
    companyName: "Titan Roofing & Solar",
    email: "dcole@titanroofingsolar.com",
    phone: "(602) 555-0177",
    cityState: "Scottsdale, AZ",
    signType: "fleet-wraps",
    signTypeLabel: "Commercial Fleet Wraps",
    signText: "TITAN ROOFING",
    tagline: "COMMERCIAL & SOLAR | ROC #33910",
    fontName: "Impact",
    paletteName: "Royal Blue & White",
    mountingStyle: "High-Roof Cargo Van Side",
    widthFt: 14,
    heightFt: 5,
    illumination: "none",
    includeInstallEstimate: false,
    estimatedLow: 2840,
    estimatedHigh: 3290,
    depositPaid: 250,
    paymentMethod: "PayPal",
    status: "Deposit Paid",
    watermarkedPreviewUrl: "",
    uploadedLogoName: "titan-shield.png",
    notes: "Looking to wrap 4 Sprinter vans after initial proof approval.",
  },
];

export function calculateEstimate(
  signType: SignCategorySlug,
  widthFt: number,
  heightFt: number,
  illumination: "none" | "front-lit" | "halo-lit",
  includeInstall: boolean,
  formula: PricingFormula
) {
  const safeW = Math.max(1, Number(widthFt) || 1);
  const safeH = Math.max(1, Number(heightFt) || 1);
  const sqFt = safeW * safeH;
  const rate = formula.rates[signType] || DEFAULT_PRICING_FORMULA.rates[signType];
  let raw = rate.basePrice + sqFt * rate.ratePerSqFt;

  if (illumination === "front-lit") {
    raw *= formula.illuminationMultiplier;
  } else if (illumination === "halo-lit") {
    raw *= formula.haloMultiplier;
  }

  if (includeInstall) {
    raw += formula.installEstimateFlat;
  }

  const low = Math.round((raw * 0.92) / 10) * 10;
  const high = Math.round((raw * 1.08) / 10) * 10;
  return {
    sqFt: Number(sqFt.toFixed(1)),
    low,
    high,
  };
}
