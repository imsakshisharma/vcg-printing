export type DesignVersion = "A" | "B";

export type SignCategorySlug =
  | "channel-letters"
  | "reverse-channel-letters"
  | "monument-signs"
  | "billboards"
  | "led-digital-signage"
  | "neon-signs"
  | "box-signs"
  | "blade-signs"
  | "awnings"
  | "parking-lot"
  | "national-brands"
  | "fleet-wraps"
  | "auto-dealerships"
  | "boat-wraps"
  | "yacht-signs"
  | "banners"
  | "real-estate-signs"
  | "sandwich-boards"
  | "yard-signs"
  | "retail-signs"
  | "window-graphics"
  | "apparel"
  | "custom-fabrication-welding"
  | "repair-and-service"
  | "international-shipping";

export type DivisionGroup =
  | "Signs & Architectural"
  | "Marine & Automotive"
  | "Print, Retail & Apparel"
  | "Service, Welding & Global";

export interface SignTypeSpec {
  slug: SignCategorySlug;
  name: string;
  shortName: string;
  group: DivisionGroup;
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

export const COMPANY_INFO = {
  name: "VCG PRINTING & Signs",
  shortName: "VCG PRINTING & Signs",
  legalName: "Visual Communication Group - Full Service Printing & Sign Shop",
  tagline: "A Business with no SIGN, Is a SIGN of NO Business",
  motto: "Your Vision... Our Expertise!",
  address: "4350 NE 6th Ave, Oakland Park, FL 33334",
  phone: "954-565-VCG1 (8241)",
  email: "info@vcgprinting.com",
  zelleEmail: "payments@vcgprinting.com",
  website: "www.VCGprinting.com",
  windRating: "170+ MPH",
};

export const SIGN_TYPES: SignTypeSpec[] = [
  {
    slug: "channel-letters",
    name: "Channel Letters",
    shortName: "Channel Letters",
    group: "Signs & Architectural",
    tagline: "UL-Listed Front-Lit & Dual-Lit Storefront Channel Letters",
    heroSummary:
      "CNC-routed aluminum front-lit channel letters wired with waterproof LEDs and rated for 170+ MPH hurricane wind loads.",
    overview:
      "Front-lit channel letters remain the standard for high-visibility commercial storefronts. At VCG PRINTING & Signs, every letter set is formed from heavy-gauge aluminum returns, fitted with UL-listed Samsung or Sloan LEDs, and built to pass 170+ MPH wind code inspections.",
    imageUrl: "/images/vcg-channel-real.jpg",
    basePrice: 1250,
    ratePerSqFt: 88,
    defaultWidthFt: 10,
    defaultHeightFt: 2.5,
    illuminationSupport: true,
    leadTime: "14-21 Business Days",
    applications: [
      "Retail Storefronts and Shopping Plazas",
      "Medical Clinics and Pharmacies",
      "Restaurants and Hospitality Facades",
      "Commercial Office Buildings",
    ],
    specs: [
      { label: "Letter Returns", value: "0.040 in. to 0.063 in. Pre-Finished Aluminum" },
      { label: "Face Material", value: "3/16 in. Impact-Modified Cast Acrylic + Trim Cap" },
      { label: "Illumination", value: "6500K-7100K UL-Listed Waterproof LED Modules" },
      { label: "Mounting", value: "Flush Direct-to-Fascia or Aluminum Raceway" },
      { label: "Compliance", value: "UL 48 Listed and NEC Article 600 Compliant" },
      { label: "Wind Rating", value: "Engineered for 170+ MPH Coastal Wind Loads" },
    ],
    wpNotes: "Previous site category (vcgprinting.com/signs/channel-letters).",
  },
  {
    slug: "reverse-channel-letters",
    name: "Reverse Channel Letter Signs",
    shortName: "Reverse Channel",
    group: "Signs & Architectural",
    tagline: "Halo-Lit Stainless & Brushed Aluminum Reverse Channel Lettering",
    heroSummary:
      "Standoff-mounted reverse channel letters casting an architectural halo glow across stone, brick, or metal facades.",
    overview:
      "Reverse channel letters deliver upscale architectural depth with a clean rear halo glow. Fabricated from 304 stainless steel or welded aluminum with clear polycarbonate backs, each letter mounts on standoffs rated for 170+ MPH winds.",
    imageUrl: "/images/channel-letters.jpg",
    basePrice: 1450,
    ratePerSqFt: 96,
    defaultWidthFt: 10,
    defaultHeightFt: 2.5,
    illuminationSupport: true,
    leadTime: "14-21 Business Days",
    applications: [
      "Banks, Financial Offices and Corporate Lobbies",
      "Luxury Retail Boutiques and Salons",
      "Hotel Entrances and Upscale Dining",
      "Architectural Masonry and Stone Facades",
    ],
    specs: [
      { label: "Shell Material", value: "304 Stainless Steel or 0.063 in. Welded Aluminum" },
      { label: "Backplate", value: "Clear Lexan / Polycarbonate Diffuser Backs" },
      { label: "Halo Lighting", value: "3000K-6500K Waterproof Halo LEDs" },
      { label: "Standoffs", value: "1.5 in. Threaded Stainless Spacers + Drill Pattern" },
      { label: "Finish", value: "Brushed Chrome, Satin Black or Custom PMS Paint" },
      { label: "Wind Rating", value: "170+ MPH Standoff Anchoring Spec" },
    ],
    wpNotes: "Requested by client (Reverse Channel Letter Signs).",
  },
  {
    slug: "monument-signs",
    name: "Monument Signs",
    shortName: "Monument Signs",
    group: "Signs & Architectural",
    tagline: "Ground-Level Architectural Landmarks Rated for 170+ MPH",
    heroSummary:
      "Custom masonry, brushed chrome aluminum, and lit cabinet monument signs built to anchor property entrances.",
    overview:
      "A ground monument sign establishes clear street visibility at the entrance to your plaza or campus. VCG PRINTING & Signs fabricates welded steel-core aluminum cabinets, stone or stucco bases, and push-through acrylic graphics.",
    imageUrl: "/images/monument-sign.jpg",
    basePrice: 3200,
    ratePerSqFt: 115,
    defaultWidthFt: 8,
    defaultHeightFt: 5,
    illuminationSupport: true,
    leadTime: "3-5 Weeks",
    applications: [
      "Corporate Campuses and Industrial Parks",
      "Multi-Tenant Office and Medical Plazas",
      "Schools, Churches and Municipal Entrances",
      "Master-Planned Communities",
    ],
    specs: [
      { label: "Internal Frame", value: "Welded Structural Steel Tube with Epoxy Primer" },
      { label: "Cladding", value: "0.090 in. Brushed Aluminum or Masonry Stucco" },
      { label: "Graphics", value: "Routed Push-Through 1/2 in. Acrylic or Chrome Metal" },
      { label: "Finish", value: "Two-Part Automotive Polyurethane" },
      { label: "Wind Rating", value: "PE-Stamped 170+ MPH Structural Footing Specs" },
      { label: "Access", value: "Hinged Internal Panels for LED Service" },
    ],
    wpNotes: "Previous site category (vcgprinting.com/signs/monument).",
  },
  {
    slug: "billboards",
    name: "Billboards & Pole Signs",
    shortName: "Billboards",
    group: "Signs & Architectural",
    tagline: "Highway Billboards, Pylons and High-Elevation Pole Structures",
    heroSummary:
      "Heavy structural steel billboards and multi-tenant corridor pole signs engineered for 170+ MPH wind loads.",
    overview:
      "Properties along highways and major corridors need vertical height and heavy steel framing. VCG PRINTING & Signs manages structural calculations, illuminated cabinet fabrication, large billboard faces, and crane installation.",
    imageUrl: "/images/hero-signage.jpg",
    basePrice: 5800,
    ratePerSqFt: 135,
    defaultWidthFt: 14,
    defaultHeightFt: 12,
    illuminationSupport: true,
    leadTime: "4-6 Weeks",
    applications: [
      "Highway Billboards and Interstate Corridors",
      "Multi-Tenant Shopping Center Pole Signs",
      "Auto Dealerships and Travel Plazas",
      "Industrial Logistics Hubs",
    ],
    specs: [
      { label: "Structure", value: "Schedule 40/80 Steel Pipe or Twin I-Beams" },
      { label: "Cabinet Depth", value: "10 in. to 16 in. Extruded Aluminum Sign Box" },
      { label: "Faces", value: "Polycarbonate, Flex-Face or Tensioned Billboard Vinyl" },
      { label: "Lighting", value: "High-Output Double-Sided LED Retrofit Sticks" },
      { label: "Tenants", value: "Slide-In Aluminum Divider Retainers" },
      { label: "Wind Rating", value: "PE-Stamped 170+ MPH Wind and Soil Engineering" },
    ],
    wpNotes: "Requested by client (Billboards).",
  },
  {
    slug: "led-digital-signage",
    name: "LED Digital Signage",
    shortName: "LED Digital Signs",
    group: "Signs & Architectural",
    tagline: "LED Wall Signs, Digital Billboards, Monument and Pole Signs",
    heroSummary:
      "Full-color programmable LED displays built for building walls, digital billboards, monuments, and tall pole signs.",
    overview:
      "Update pricing, promotions, and announcements instantly with high-nit outdoor LED boards. VCG PRINTING & Signs integrates IP65 weatherproof LED displays into building wall cabinets, digital roadside billboards, monument bases, and highway pole signs.",
    imageUrl: "/images/vcg-chrome-sign.png",
    basePrice: 6500,
    ratePerSqFt: 195,
    defaultWidthFt: 8,
    defaultHeightFt: 4,
    illuminationSupport: true,
    leadTime: "3-5 Weeks",
    applications: [
      "LED Wall Signs on Retail & Commercial Facades",
      "Digital Roadside Billboards",
      "LED Monument Signs for Schools & Plazas",
      "Digital Pole Signs for Fuel, Auto & Hospitality",
    ],
    specs: [
      { label: "Formats", value: "Wall Signs, Billboards, Monument and Pole Cabinets" },
      { label: "Pixel Pitch", value: "6mm, 8mm, 10mm and 16mm Outdoor SMD LEDs" },
      { label: "Brightness", value: "6,500 to 10,000 Nits Daylight Readable" },
      { label: "Weather Rating", value: "IP65 Sealed Aluminum Cabinet Modules" },
      { label: "Control", value: "Cloud Wi-Fi / 4G Content Scheduling" },
      { label: "Wind Rating", value: "170+ MPH Structural Cabinet Integration" },
    ],
    wpNotes: "Previous Digital Billboard + Client LED Digital Signage (Wall, Billboard, Monument, Pole).",
  },
  {
    slug: "neon-signs",
    name: "Neon Signs",
    shortName: "Neon Signs",
    group: "Signs & Architectural",
    tagline: "Custom Glass Neon and Architectural Flex LED Neon Signs",
    heroSummary:
      "Hand-bent gas-tube neon and weatherproof LED neon mounted on clear acrylic, chrome aluminum, or matte black panels.",
    overview:
      "Classic neon lighting draws evening attention for restaurants, bars, showrooms, and retail windows. We fabricate custom script logos, border tubing, and multi-color neon signs built to UL standards.",
    imageUrl: "/images/vcg-chrome-sign.png",
    basePrice: 750,
    ratePerSqFt: 72,
    defaultWidthFt: 5,
    defaultHeightFt: 2.5,
    illuminationSupport: true,
    leadTime: "10-14 Business Days",
    applications: [
      "Restaurants, Bars, Lounges and Nightlife",
      "Retail Storefront Windows and Feature Walls",
      "Showroom and Lobby Custom Logo Backdrops",
      "Exterior Border Tubing Accents",
    ],
    specs: [
      { label: "Tubing", value: "Traditional 10mm-15mm Glass Neon or UL Flex LED Neon" },
      { label: "Backings", value: "Clear Acrylic, Brushed Chrome Aluminum or Steel Pan" },
      { label: "Power", value: "UL-Listed Solid-State Low-Noise Transformers" },
      { label: "Controls", value: "Optional Dimmer and Flash Controller" },
      { label: "Outdoor Use", value: "IP67 Weatherproof Encapsulation Available" },
      { label: "Mounting", value: "Chrome Standoffs, Hanging Chain or Flush" },
    ],
    wpNotes: "Previous site category (vcgprinting.com/signs/neon) + Client request.",
  },
  {
    slug: "box-signs",
    name: "Box Signs",
    shortName: "Box Signs",
    group: "Signs & Architectural",
    tagline: "Illuminated Aluminum Lightbox Cabinets with Acrylic & Pan Faces",
    heroSummary:
      "Single- and double-sided extruded aluminum lightbox cabinets engineered for retail plazas and 170+ MPH winds.",
    overview:
      "Box signs (cabinet signs) offer bold illuminated branding in a durable, serviceable aluminum enclosure. We fabricate flush wall cabinets and double-face projecting lightboxes with UV-printed polycarbonate or push-through faces.",
    imageUrl: "/images/hero-signage.jpg",
    basePrice: 1150,
    ratePerSqFt: 78,
    defaultWidthFt: 8,
    defaultHeightFt: 3,
    illuminationSupport: true,
    leadTime: "10-15 Business Days",
    applications: [
      "Strip Center Facade Sign Bands",
      "Convenience Stores and Gas Stations",
      "Medical, Dental and Urgent Care Clinics",
      "Replacement Faces for Existing Lightboxes",
    ],
    specs: [
      { label: "Cabinet Frame", value: "5 in. to 10 in. Extruded Architectural Aluminum" },
      { label: "Sign Faces", value: "Flat Acrylic, Pan-Formed Lexan or Flex-Face" },
      { label: "Illumination", value: "High-Efficiency UL-Listed LED Sticks" },
      { label: "Finish", value: "Two-Part Polyurethane Paint (Any PMS Color)" },
      { label: "Wind Rating", value: "170+ MPH Structural Wall Anchoring" },
      { label: "Service", value: "Removable Retainer Frame for Fast Face Swaps" },
    ],
    wpNotes: "Previous site category (vcgprinting.com/signs/box-signs).",
  },
  {
    slug: "blade-signs",
    name: "Blade Signs",
    shortName: "Blade Signs",
    group: "Signs & Architectural",
    tagline: "Double-Sided Projecting Pedestrian and Corridor Blade Signs",
    heroSummary:
      "Architectural projecting blade signs mounted perpendicular to storefronts for high sidewalk visibility.",
    overview:
      "Blade signs capture foot and slow vehicle traffic looking down busy retail streets. VCG PRINTING & Signs fabricates illuminated lightbox blades, routed aluminum brackets, and dimensional plaques engineered for 170+ MPH coastal wind loads.",
    imageUrl: "/images/channel-letters.jpg",
    basePrice: 980,
    ratePerSqFt: 85,
    defaultWidthFt: 4,
    defaultHeightFt: 3,
    illuminationSupport: true,
    leadTime: "10-15 Business Days",
    applications: [
      "Downtown Retail Walkways and Lifestyle Centers",
      "Boutiques, Salons, Cafes and Breweries",
      "Parking Garage and Tenant Directional Blades",
      "Historic District Bracketed Storefronts",
    ],
    specs: [
      { label: "Visibility", value: "Double-Sided Illuminated or Non-Lit Graphics" },
      { label: "Bracket", value: "Heavy-Wall Welded Steel or Aluminum Wall Plate" },
      { label: "Cabinet", value: "0.090 in. Aluminum with Chrome or Matte Trim" },
      { label: "Faces", value: "Push-Through Acrylic or Dimensional Applied Copy" },
      { label: "Wind Rating", value: "170+ MPH Engineered Cantilever Bracket" },
      { label: "Compliance", value: "UL 48 Listed Lighting Options" },
    ],
    wpNotes: "Previous site category (vcgprinting.com/signs/blade).",
  },
  {
    slug: "awnings",
    name: "Awnings",
    shortName: "Awnings",
    group: "Signs & Architectural",
    tagline: "Custom Welded Aluminum Canopy Awnings & Printed Storefront Awnings",
    heroSummary:
      "Welded structural aluminum frames clad in Sunbrella fabric or ACM metal panels with custom graphics and lighting.",
    overview:
      "Storefront awnings provide shade, rain shelter, and high-impact street branding at the same time. VCG PRINTING & Signs welds custom aluminum frames in-house and finishes them with UV-resistant architectural fabrics or rigid metal cladding.",
    imageUrl: "/images/vcg-signs-banner.jpg",
    basePrice: 1850,
    ratePerSqFt: 68,
    defaultWidthFt: 12,
    defaultHeightFt: 4,
    illuminationSupport: true,
    leadTime: "2-4 Weeks",
    applications: [
      "Storefront Entrances and Patio Coverings",
      "Restaurants, Hotels and Retail Plazas",
      "Backlit Vinyl Awning Sign Bands",
      "Architectural Metal Canopy Additions",
    ],
    specs: [
      { label: "Frame", value: "TIG/MIG Welded 6061 Structural Aluminum Tube" },
      { label: "Coverings", value: "Sunbrella Marine Canvas, Eradicate Vinyl or ACM" },
      { label: "Graphics", value: "Heat-Applied Vinyl, Screen Print or Applied Letters" },
      { label: "Lighting", value: "Down-Lit Soffit Spots or Internal Backlighting" },
      { label: "Wind Rating", value: "170+ MPH HVHZ Structural Engineering" },
      { label: "Custom Fit", value: "Waterfall, Shed, Dome and Box Profiles" },
    ],
    wpNotes: "Previous site category (vcgprinting.com/signs/awnings).",
  },
  {
    slug: "parking-lot",
    name: "Parking Lot Signs",
    shortName: "Parking Lot Signs",
    group: "Signs & Architectural",
    tagline: "Reflective Aluminum Traffic, ADA Parking, Directional & Tow-Away Signs",
    heroSummary:
      "MUTCD reflective aluminum parking signs, ADA accessible stall markers, speed limit signs, and U-channel posts.",
    overview:
      "Keep commercial parking lots organized, safe, and code-compliant. VCG PRINTING & Signs manufactures heavy-gauge .080 aluminum parking, fire lane, reserved tenant, and ADA handicap signs on galvanized U-channel or round posts.",
    imageUrl: "/images/interior-ada.jpg",
    basePrice: 195,
    ratePerSqFt: 24,
    defaultWidthFt: 2,
    defaultHeightFt: 3,
    illuminationSupport: false,
    leadTime: "3-5 Business Days",
    applications: [
      "ADA Handicap & Van-Accessible Stall Signs",
      "Fire Lane, No Parking and Tow-Away Notices",
      "Reserved Customer, EV Charging & Tenant Stalls",
      "Commercial Garage Clearance & Wayfinding",
    ],
    specs: [
      { label: "Sign Blank", value: "0.080 in. Rust-Proof Highway Grade Aluminum" },
      { label: "Reflectivity", value: "3M Engineer Grade or High-Intensity Prismatic" },
      { label: "Posts", value: "Galvanized U-Channel, Square Tube or Bollard Mount" },
      { label: "Compliance", value: "MUTCD, FDOT and Local Fire Marshal Standards" },
      { label: "Overlaminate", value: "Anti-Graffiti UV Clear Coat Available" },
      { label: "Installation", value: "Core-Drilled Concrete or Asphalt Anchoring" },
    ],
    wpNotes: "Previous site category (vcgprinting.com/signs/parking-lot).",
  },
  {
    slug: "national-brands",
    name: "National Brands",
    shortName: "National Brands",
    group: "Signs & Architectural",
    tagline: "Multi-Site Brand Rollouts, Franchise Conversions & National Specs",
    heroSummary:
      "Consistent manufacturing, landlord permit coordination, and multi-location installation for regional and national chains.",
    overview:
      "Franchises and national brands depend on exact Pantone matching, strict sign criteria adherence, and reliable timelines across dozens of stores. VCG PRINTING & Signs fabricates, crated-ships, and coordinates permitting for multi-state rollouts.",
    imageUrl: "/images/hero-signage.jpg",
    basePrice: 2500,
    ratePerSqFt: 85,
    defaultWidthFt: 14,
    defaultHeightFt: 3,
    illuminationSupport: true,
    leadTime: "2-4 Weeks",
    applications: [
      "National Retail & QSR Restaurant Franchises",
      "Multi-Location Medical & Fitness Chains",
      "Corporate Rebrands and Store Conversions",
      "Prototype Store Sign Fabrication",
    ],
    specs: [
      { label: "Color Control", value: "Spectrophotometer PMS & 3M Translucent Matching" },
      { label: "Permitting", value: "Site Surveys, Landlord Submittals & City Packets" },
      { label: "Fabrication", value: "UL 48 Channel Letters, Lightboxes & Interiors" },
      { label: "Wind Rating", value: "170+ MPH Coastal & Inland Structural Specs" },
      { label: "Logistics", value: "Dedicated Crating & Multi-State Install Network" },
      { label: "Account Team", value: "Single Project Manager for All Locations" },
    ],
    wpNotes: "Previous site category (vcgprinting.com/signs/national-brands).",
  },
  {
    slug: "fleet-wraps",
    name: "Fleet Wraps",
    shortName: "Fleet Wraps",
    group: "Marine & Automotive",
    tagline: "Turn Service Trucks, Sprinter Vans and Trailers Into Rolling Billboards",
    heroSummary:
      "3M cast-vinyl commercial wraps engineered for chrome/metallic color pop and long-term durability across fleets.",
    overview:
      "Fleet graphics generate daily impressions wherever your trucks drive or park. VCG PRINTING & Signs designs, prints, laminates, and installs full wraps, partial wraps, reflective stripes, and USDOT lettering.",
    imageUrl: "/images/vcg-fleet-truck.png",
    basePrice: 1450,
    ratePerSqFt: 22,
    defaultWidthFt: 14,
    defaultHeightFt: 5,
    illuminationSupport: false,
    leadTime: "5-10 Business Days",
    applications: [
      "Service Trucks, Bucket Trucks and Utility Vans",
      "Sprinter Vans, Box Trucks and Enclosed Trailers",
      "Commercial Delivery and Logistics Fleets",
      "Municipal Service Vehicles",
    ],
    specs: [
      { label: "Vinyl Media", value: "3M IJ180mC-10 or Avery MPI 1105 Cast Air-Release" },
      { label: "Overlaminate", value: "UV Cast Gloss, Satin, Matte or Chrome Film" },
      { label: "Print Quality", value: "1440 DPI Eco-Solvent / Latex Color-Matched" },
      { label: "Lifespan", value: "5-7 Years Vertical Outdoor Exposure" },
      { label: "Compliance", value: "USDOT, MC and Unit Numbering Included" },
      { label: "Warranty", value: "3M MCS Film and Adhesion Coverage" },
    ],
    wpNotes: "Previous site category (vcgprinting.com/signs/fleet-wraps).",
  },
  {
    slug: "auto-dealerships",
    name: "Auto Dealerships & Automakers",
    shortName: "Auto Dealerships",
    group: "Marine & Automotive",
    tagline: "Showroom Branding, Service Drive Signage, Lot Poles and OEM Graphics",
    heroSummary:
      "Complete dealership sign packages including OEM facade emblems, service lane portals, windshield graphics, and lot signage.",
    overview:
      "Automotive dealerships and automakers require exact corporate brand compliance across showrooms, service bays, and outdoor lots. VCG PRINTING & Signs builds illuminated pylons, chrome showroom lettering, service archways, and dealer vehicle graphics.",
    imageUrl: "/images/fleet-wrap.jpg",
    basePrice: 2800,
    ratePerSqFt: 78,
    defaultWidthFt: 12,
    defaultHeightFt: 4,
    illuminationSupport: true,
    leadTime: "2-4 Weeks",
    applications: [
      "Franchise Auto Dealership Showrooms & Service Bays",
      "Independent Pre-Owned Lot Pylons & Flags",
      "OEM Branded Wall Graphics & Chrome Emblems",
      "Loaner, Parts & Fleet Vehicle Wraps",
    ],
    specs: [
      { label: "OEM Matching", value: "Exact Pantone, Brushed ACM and Chrome Specs" },
      { label: "Lot Signage", value: "Service Drive Portals, Pole Banners & Pylons" },
      { label: "Showroom", value: "Tension Fabric Lightboxes, Floor & Glass Decals" },
      { label: "Print Items", value: "Hang Tags, Windshield Banners & Spec Sheets" },
      { label: "Wind Rating", value: "170+ MPH Exterior Lot Sign Compliance" },
      { label: "Rollouts", value: "Multi-Rooftop Dealer Group Coordination" },
    ],
    wpNotes: "Requested by client (Auto dealerships and other automakers).",
  },
  {
    slug: "boat-wraps",
    name: "Boat Wraps",
    shortName: "Boat Wraps",
    group: "Marine & Automotive",
    tagline: "Saltwater-Grade 3M Marine Vinyl Hull Wraps & Tournament Graphics",
    heroSummary:
      "Custom full and partial marine hull wraps printed on high-tack UV-laminated cast vinyl built for sun and salt spray.",
    overview:
      "Protect your gelcoat while turning heads offshore and at the dock. VCG PRINTING & Signs templates, prints, and installs saltwater-resistant boat wraps, metallic stripes, registration numbers, and tournament sponsor graphics.",
    imageUrl: "/images/boat-yacht.jpg",
    basePrice: 1850,
    ratePerSqFt: 28,
    defaultWidthFt: 24,
    defaultHeightFt: 3.5,
    illuminationSupport: false,
    leadTime: "5-10 Business Days",
    applications: [
      "Center Console Offshore Fishing Boats",
      "Sportfishers, Catamarans and Express Cruisers",
      "Wakeboard, Bass and Tournament Boats",
      "Commercial Charter and Tour Vessels",
    ],
    specs: [
      { label: "Marine Vinyl", value: "3M IJ180mC / Avery Marine Cast Vinyl" },
      { label: "Laminate", value: "Heavy-Duty UV Marine Overlaminate" },
      { label: "Edge Sealing", value: "3M Edge Sealer 3950 Along Waterline Seams" },
      { label: "Finishes", value: "Brushed Metallic, Carbon Fiber & Chrome Accents" },
      { label: "Registration", value: "Matching USCG / State Registration Numbers" },
      { label: "Service", value: "Mobile Dockside & Boatyard Installation" },
    ],
    wpNotes: "Previous site category (vcgprinting.com/signs/boat-wraps) + Client request.",
  },
  {
    slug: "yacht-signs",
    name: "Yacht Signs",
    shortName: "Yacht Signs",
    group: "Marine & Automotive",
    tagline: "Backlit 316 Marine Stainless Steel & Chrome Illuminated Yacht Lettering",
    heroSummary:
      "CNC-machined 316 marine stainless steel and IP68 LED halo-lit yacht nameboards built for saltwater durability.",
    overview:
      "Superyachts and custom vessels require corrosion-proof marine metalwork. VCG PRINTING & Signs fabricates mirror-polished 316 marine stainless steel, brushed chrome, and waterproof LED backlit transom nameboards wired for 12V or 24V DC marine systems.",
    imageUrl: "/images/boat-yacht.jpg",
    basePrice: 1950,
    ratePerSqFt: 145,
    defaultWidthFt: 8,
    defaultHeightFt: 2,
    illuminationSupport: true,
    leadTime: "2-3 Weeks",
    applications: [
      "Yacht Transom Nameboards & Home Port Lettering",
      "Superyacht Side-Hull Illuminated Branding",
      "Tender and Chase Boat Matching Nameplates",
      "Private Marina Slip Identification",
    ],
    specs: [
      { label: "Marine Metal", value: "316L Mirror-Polished or Brushed Marine Stainless" },
      { label: "Illumination", value: "IP68 Submersible-Grade RGBW or Single-Color LED" },
      { label: "Voltage", value: "12V DC / 24V DC Marine Power Ready" },
      { label: "Face Acrylic", value: "Marine Cast Opal / Clear Light-Diffusing Base" },
      { label: "Hardware", value: "316 Stainless Studs and 1:1 Hull Drill Pattern" },
      { label: "Shipping", value: "Worldwide Crated Air Freight to Any Shipyard" },
    ],
    wpNotes: "Requested by client (Yacht Signs).",
  },
  {
    slug: "banners",
    name: "Banner Printing & Installation",
    shortName: "Banners & Install",
    group: "Print, Retail & Apparel",
    tagline: "Heavy-Duty 13oz-18oz Vinyl Banners, Wind-Slit Mesh & Building Wraps",
    heroSummary:
      "Large-format outdoor vinyl banners, wind-slit mesh fence wraps, pole banners, and field tension installation.",
    overview:
      "From grand opening announcements to multi-story construction mesh wraps, VCG PRINTING & Signs prints crisp full-color banners with welded hems, webbing, and brass grommets, and handles field installation.",
    imageUrl: "/images/vcg-banners.jpg",
    basePrice: 185,
    ratePerSqFt: 9,
    defaultWidthFt: 10,
    defaultHeightFt: 4,
    illuminationSupport: false,
    leadTime: "2-5 Business Days",
    applications: [
      "Grand Opening and Commercial Leasing Banners",
      "Construction Fence Wind-Slit Mesh Wraps",
      "Streetlight Pole Banner Brackets & Hardware",
      "Trade Show Step-and-Repeat Backdrops",
    ],
    specs: [
      { label: "Vinyl Stock", value: "13oz Scrim, 18oz Blockout Double-Sided or 8oz Mesh" },
      { label: "Finishing", value: "Heat-Welded Hem, Webbing & #2 Brass Grommets" },
      { label: "Wind Relief", value: "Die-Cut Wind Slits or 70/30 Air-Flow Mesh" },
      { label: "Ink Durability", value: "UV-Cured Outdoor Fade-Resistant Full Color" },
      { label: "Installation", value: "Bucket Truck Frame & Masonry Mounting" },
      { label: "Turnaround", value: "Rush 24-48 Hour Print Available" },
    ],
    wpNotes: "Previous site category (vcgprinting.com/signs/banners) + Client install request.",
  },
  {
    slug: "real-estate-signs",
    name: "Real Estate Signs",
    shortName: "Real Estate Signs",
    group: "Print, Retail & Apparel",
    tagline: "Commercial Leasing V-Panels, Post-and-Panel Systems & Riders",
    heroSummary:
      "Weatherproof ACM aluminum and PVC commercial leasing boards, 4x4 post systems, and brokerage riders.",
    overview:
      "Commercial real estate brokers and developers need clean, sturdy site signs that hold up in coastal weather. VCG PRINTING & Signs prints and installs 4x8 commercial boards, V-shaped corner signs, post arms, and custom riders.",
    imageUrl: "/images/monument-sign.jpg",
    basePrice: 240,
    ratePerSqFt: 18,
    defaultWidthFt: 8,
    defaultHeightFt: 4,
    illuminationSupport: false,
    leadTime: "3-6 Business Days",
    applications: [
      "Commercial Lease, Sale & Development 4x8 Panels",
      "Corner Lot Double-Face V-Signs",
      "Residential Brokerage Post Arms & Riders",
      "Coming Soon Site Rendering Boards",
    ],
    specs: [
      { label: "Substrates", value: "3mm or 6mm Aluminum Composite (ACM) & MDO" },
      { label: "Posts", value: "4x4 Pressure-Treated Painted Wood or Vinyl Posts" },
      { label: "Lamination", value: "Anti-Graffiti & High-Gloss UV Laminate" },
      { label: "Wind Stability", value: "Deep-Augered 170+ MPH Ground Post Anchoring" },
      { label: "Riders", value: "Custom Phone, QR Code & Sq-Ft Riders" },
      { label: "Service", value: "Site Removal, Storage & Re-Install Available" },
    ],
    wpNotes: "Requested by client (Realestate Signs).",
  },
  {
    slug: "sandwich-boards",
    name: "Sandwich Board Signs",
    shortName: "Sandwich Boards",
    group: "Print, Retail & Apparel",
    tagline: "Heavy-Duty A-Frame Sidewalk Stands with Quick-Change Panels",
    heroSummary:
      "Ballast-weighted A-frame sidewalk sandwich boards with interchangeable full-color aluminum or coroplast inserts.",
    overview:
      "Capture walk-up customers right on the sidewalk. VCG PRINTING & Signs supplies Signicade frames, steel A-frames, and custom-printed slide-in panels built to stay upright in coastal breezes.",
    imageUrl: "/images/vcg-signs-banner.jpg",
    basePrice: 165,
    ratePerSqFt: 16,
    defaultWidthFt: 2,
    defaultHeightFt: 3,
    illuminationSupport: false,
    leadTime: "2-4 Business Days",
    applications: [
      "Cafe, Bakery and Restaurant Daily Specials",
      "Retail Storefront Sidewalk Promotions",
      "Open House and Leasing Directional Stands",
      "Valet Parking and Event Check-In",
    ],
    specs: [
      { label: "Frame Types", value: "Signicade Deluxe Molded, Aluminum or Steel" },
      { label: "Inserts", value: "Double-Sided 4mm Coroplast, PVC or ACM" },
      { label: "Ballast", value: "Internal Sand/Water Fill Ports for Stability" },
      { label: "Finish", value: "UV-Laminated Matte Anti-Glare Outdoor Print" },
      { label: "Swap Panels", value: "Tool-Free Drop-In Panel Channels" },
      { label: "Bulk", value: "Multi-Unit Retail & Franchise Pricing" },
    ],
    wpNotes: "Previous site category (vcgprinting.com/signs/sandwich-boards) + Client request.",
  },
  {
    slug: "yard-signs",
    name: "Yard Signs",
    shortName: "Yard Signs",
    group: "Print, Retail & Apparel",
    tagline: "Full-Color Coroplast Lawn Signs, Step Stakes & Contractor Markers",
    heroSummary:
      "Fast-turnaround double-sided 4mm and 10mm corrugated plastic yard signs with heavy-duty galvanized H-stakes.",
    overview:
      "From roofing and landscaping job sites to local events and campaigns, VCG PRINTING & Signs prints sharp single- and double-sided yard signs in runs from 10 to 5,000+ with quick local pickup or shipping.",
    imageUrl: "/images/vcg-signs-banner.jpg",
    basePrice: 120,
    ratePerSqFt: 12,
    defaultWidthFt: 2,
    defaultHeightFt: 1.5,
    illuminationSupport: false,
    leadTime: "2-3 Business Days",
    applications: [
      "Roofing, HVAC, Pool and Contractor Job Sites",
      "Real Estate Open House Directional Arrows",
      "School Events, Boosters and Graduations",
      "Local Elections and Community Campaigns",
    ],
    specs: [
      { label: "Material", value: "4mm White Fluted Coroplast or 10mm Rigid Poly" },
      { label: "Printing", value: "Direct-to-Board UV Flatbed Full Bleed Color" },
      { label: "Sides", value: "Single-Sided or Double-Sided Copy" },
      { label: "Stakes", value: "10 in. x 30 in. Heavy 9-Gauge Wire H-Stakes" },
      { label: "Shapes", value: "Standard 18x24, 24x36 or Custom Die-Cut" },
      { label: "Volume", value: "Tiered Bulk Pricing for 25, 100, 500+ Units" },
    ],
    wpNotes: "Requested by client (Yard signs).",
  },
  {
    slug: "retail-signs",
    name: "Retail Signs",
    shortName: "Retail Signs",
    group: "Print, Retail & Apparel",
    tagline: "Point-of-Purchase Displays, Aisle Headers, Wall Murals & Merchandising",
    heroSummary:
      "High-impact interior retail signage, department headers, floor graphics, and backlit menu boards.",
    overview:
      "Help shoppers navigate aisles and highlight featured promotions. VCG PRINTING & Signs produces rigid PVC/foamboard displays, backlit menu boards, hanging aisle blades, and full retail wall murals.",
    imageUrl: "/images/interior-ada.jpg",
    basePrice: 320,
    ratePerSqFt: 28,
    defaultWidthFt: 6,
    defaultHeightFt: 3,
    illuminationSupport: true,
    leadTime: "5-7 Business Days",
    applications: [
      "Department Headers & Hanging Aisle Signage",
      "Backlit Menu Boards & Counter Displays",
      "Retail Wall Murals & Promotional Endcaps",
      "Floor Graphics and Social/Directional Decals",
    ],
    specs: [
      { label: "Substrates", value: "Sintra PVC, Gatorfoam, Acrylic, Dibond ACM" },
      { label: "Print Finish", value: "1440 DPI UV Flatbed Direct Print" },
      { label: "Floor Vinyl", value: "UL-Listed Anti-Slip Textured Floor Laminate" },
      { label: "Lighting", value: "Slim Snap-Frame LED Lightbox Menu Panels" },
      { label: "Mounting", value: "Standoffs, Ceiling Cables or Adhesive Backing" },
      { label: "Rollouts", value: "Kitted and Labeled per Store Location" },
    ],
    wpNotes: "Previous site category (vcgprinting.com/signs/retail).",
  },
  {
    slug: "window-graphics",
    name: "Window Graphics",
    shortName: "Windows",
    group: "Print, Retail & Apparel",
    tagline: "Perforated Window Vinyl, Frosted Etched Glass & Storefront Decals",
    heroSummary:
      "One-way perforated privacy vinyl, frosted architectural glass film, and cut-vinyl storefront hours.",
    overview:
      "Turn storefront glass into clean advertising space while managing sun glare and interior privacy. VCG PRINTING & Signs prints and installs 50/50 perforated window wraps, etched-look frosted vinyl, and crisp cut lettering.",
    imageUrl: "/images/vcg-channel-real.jpg",
    basePrice: 220,
    ratePerSqFt: 18,
    defaultWidthFt: 8,
    defaultHeightFt: 4,
    illuminationSupport: false,
    leadTime: "3-5 Business Days",
    applications: [
      "One-Way Vision Perforated Storefront Glass Wraps",
      "Frosted Privacy Bands for Office Conference Rooms",
      "Store Hours, Phone Numbers & Logo Door Decals",
      "Seasonal Sale Window Graphics",
    ],
    specs: [
      { label: "Perf Film", value: "60/40 or 50/50 Clear-Focus Perforated Vinyl + Lam" },
      { label: "Privacy Film", value: "3M Dusted / Frosted Crystal Etched Glass Vinyl" },
      { label: "Cut Lettering", value: "High-Performance 7-Year Cast Plotter Vinyl" },
      { label: "UV Shield", value: "Optically Clear Overlaminate Prevents Fading" },
      { label: "Install", value: "Bubble-Free Wet or Dry Shop Installation" },
      { label: "Removal", value: "Clean-Removing Lease-Friendly Films Available" },
    ],
    wpNotes: "Previous site category (vcgprinting.com/signs/windows).",
  },
  {
    slug: "apparel",
    name: "Apparel (Embroidery, Screen Printing & Sublimation)",
    shortName: "Apparel",
    group: "Print, Retail & Apparel",
    tagline: "In-House Embroidery, Multi-Color Screen Printing & Full Dye Sublimation",
    heroSummary:
      "Complete branded workwear and team uniforms with multi-head embroidery, screen printing, and UV dye sublimation.",
    overview:
      "Keep your crews, sales staff, and event teams outfitted in durable branded gear. VCG PRINTING & Signs runs in-house Tajima embroidery, multi-station screen printing, and full-garment dye sublimation for marine UV fishing shirts and uniforms.",
    imageUrl: "/images/vcg-apparel.png",
    basePrice: 280,
    ratePerSqFt: 14,
    defaultWidthFt: 3,
    defaultHeightFt: 2,
    illuminationSupport: false,
    leadTime: "5-10 Business Days",
    applications: [
      "Embroidered Company Polos, Work Shirts & Caps",
      "Screen-Printed Crew Tees, Hoodies & Safety Vests",
      "Full-Dye Sublimation UPF 50+ Marine & Fishing Shirts",
      "Dealership, Trade Show and Corporate Uniform Kits",
    ],
    specs: [
      { label: "Embroidery", value: "Multi-Head Tajima Digitizing for Polos & Hats" },
      { label: "Screen Printing", value: "Up to 8-Color Plastisol & Discharge Inks" },
      { label: "Sublimation", value: "Full-Garment Dye Sublimation on Moisture-Wicking Poly" },
      { label: "Garments", value: "Nike, Carhartt, Port Authority, Bella+Canvas, UPF 50+" },
      { label: "Minimums", value: "12-Piece Starter Runs to 5,000+ Bulk Orders" },
      { label: "Artwork", value: "In-House Vector Digitizing and Stitch Proofing" },
    ],
    wpNotes: "Requested by client (Apparel - Embroidery, Screen Printing & Sublimation).",
  },
  {
    slug: "custom-fabrication-welding",
    name: "Custom Fabrication & Welding",
    shortName: "Fabrication & Welding",
    group: "Service, Welding & Global",
    tagline: "In-House Structural Steel, Aluminum TIG/MIG Welding & Custom Frames",
    heroSummary:
      "Certified structural welding, CNC routing, metal bending, and heavy sign frames built to 170+ MPH codes.",
    overview:
      "Long-lasting exterior signage starts with solid metal fabrication. Our Oakland Park shop runs in-house TIG and MIG aluminum/steel welding, CNC router tables, and metal brakes to build custom frames, brackets, canopies, and trade metalwork.",
    imageUrl: "/images/vcg-chrome-sign.png",
    basePrice: 1650,
    ratePerSqFt: 95,
    defaultWidthFt: 10,
    defaultHeightFt: 4,
    illuminationSupport: false,
    leadTime: "2-4 Weeks",
    applications: [
      "Custom Welded Aluminum and Steel Sign Cabinets",
      "Architectural Awnings, Canopies and Blade Brackets",
      "Monument and Billboard Internal Structural Frames",
      "Wholesale Trade and Custom Metal Fabrication Jobs",
    ],
    specs: [
      { label: "Welding", value: "AWS-Standard Aluminum TIG/MIG and Structural Steel" },
      { label: "Machining", value: "CNC Routing, Brake Forming & Return Bending" },
      { label: "Materials", value: "6061/5052 Aluminum, 304/316 Stainless & Steel Tube" },
      { label: "Coatings", value: "Epoxy Primers, Powder Coat & Automotive Paint" },
      { label: "Wind Rating", value: "Fabricated for 170+ MPH HVHZ Compliance" },
      { label: "Custom Work", value: "One-Off Prototypes and Wholesale Trade Builds" },
    ],
    wpNotes: "Requested by client (Custom fabrication and welding job).",
  },
  {
    slug: "repair-and-service",
    name: "Repair & Service",
    shortName: "Repair & Service",
    group: "Service, Welding & Global",
    tagline: "LED Retrofits, Storm Damage Repair, Face Swaps & Bucket Truck Service",
    heroSummary:
      "Fast bucket-truck troubleshooting, fluorescent-to-LED conversions, hurricane storm repairs, and lighting maintenance.",
    overview:
      "Keep your property lit, safe, and compliant year-round. VCG PRINTING & Signs dispatches equipped service bucket trucks to diagnose outages, replace transformers, retrofit aging neon or fluorescent signs to LEDs, and repair storm damage.",
    imageUrl: "/images/vcg-fleet-truck.png",
    basePrice: 350,
    ratePerSqFt: 35,
    defaultWidthFt: 8,
    defaultHeightFt: 3,
    illuminationSupport: true,
    leadTime: "24-72 Hour Service Dispatch",
    applications: [
      "Out-of-Service Channel Letters and Pylon Cabinets",
      "Fluorescent/Neon to High-Efficiency LED Retrofits",
      "170+ MPH Storm Damage Stabilization & Face Swaps",
      "Multi-Site Property Management Maintenance",
    ],
    specs: [
      { label: "Fleet Reach", value: "Bucket Trucks Up to 45+ ft Working Height" },
      { label: "LED Retrofits", value: "UL-Classified LED Sticks & Waterproof Drivers" },
      { label: "Face Swaps", value: "Cracked Polycarbonate, Acrylic & Flex Replacement" },
      { label: "Electrical", value: "Photocell, Timer, Transformer & Disconnect Service" },
      { label: "Refinishing", value: "Pressure Wash, Rust Remediation & Repainting" },
      { label: "Reporting", value: "Before/After Photo Proof for Property Managers" },
    ],
    wpNotes: "Requested by client (Repair and service).",
  },
  {
    slug: "international-shipping",
    name: "International Design, Fabrication & Shipping",
    shortName: "International One-Stop",
    group: "Service, Welding & Global",
    tagline: "Global Design, UL/CE Fabrication, Export Crating & Worldwide Shipping",
    heroSummary:
      "One-stop shop for international resorts, Caribbean properties, yachts, and global retail rollouts shipped door-to-port.",
    overview:
      "Shipping signs, marine lettering, printed displays, or branded apparel outside the continental U.S.? From South Florida, VCG PRINTING & Signs designs, fabricates, ISPM-15 export crates, and ships worldwide by air or ocean freight.",
    imageUrl: "/images/monument-sign.jpg",
    basePrice: 2400,
    ratePerSqFt: 98,
    defaultWidthFt: 10,
    defaultHeightFt: 4,
    illuminationSupport: true,
    leadTime: "2-4 Weeks + Export Transit",
    applications: [
      "Caribbean, Bahamas and Island Resort Signage",
      "International Yacht Refits and Marine Shipyards",
      "Overseas Franchise Storefront Kits & Interiors",
      "Export-Crated Channel Letters, Monuments & Displays",
    ],
    specs: [
      { label: "Scope", value: "Concept Design, Fabrication, Printing & Logistics" },
      { label: "Export Crating", value: "ISPM-15 Certified Heat-Treated Wood Crates" },
      { label: "Voltage Options", value: "110V, 220V-240V AC or 12V/24V DC Specs" },
      { label: "Freight Modes", value: "Air Freight, LCL and Full Container Ocean" },
      { label: "Install Kits", value: "1:1 Templates, Hardware & Install Guides" },
      { label: "Coastal Spec", value: "316 Stainless & 170+ MPH Tropical Storm Spec" },
    ],
    wpNotes: "Requested by client (International design fabrication and Shipping one stop shop).",
  },
];

export const INITIAL_GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: "proj-01",
    title: "VCG Commercial Fleet Truck - Chrome & Royal Blue Wrap",
    client: "VCG PRINTING & Signs",
    category: "fleet-wraps",
    categoryLabel: "Fleet Wraps",
    location: "Oakland Park, FL",
    dimensions: "14 ft x 5.5 ft Utility Body",
    year: "2026",
    featured: true,
    summary:
      "Full 3M IJ180mC metallic chrome, royal blue, and high-visibility orange fleet wrap on an F-350 bucket service truck.",
    materials: "3M IJ180mC Cast Vinyl + Chrome Accent Film + Gloss Laminate",
    illumination: "Reflective Safety Trim",
    imageUrl: "/images/vcg-fleet-truck.png",
    visualStyle: {
      bgPrimary: "#0f172a",
      bgSecondary: "#1d4ed8",
      accentColor: "#f97316",
      signText: "VCG PRINTING & SIGNS",
      subText: "OAKLAND PARK, FL | FLEET WRAP",
      signKind: "fleet",
    },
  },
  {
    id: "proj-02",
    title: "Meridian Medical Plaza - 170+ MPH Architectural Monument",
    client: "Meridian Healthcare Properties",
    category: "monument-signs",
    categoryLabel: "Monument Signs",
    location: "Fort Lauderdale, FL",
    dimensions: "10 ft W x 6 ft H",
    year: "2026",
    featured: true,
    summary:
      "Double-sided aluminum monument engineered for 170+ MPH hurricane wind loads with brushed chrome trim and lit push-through plaques.",
    materials: "Welded Steel Core, 0.090 in. Aluminum Cladding, 1/2 in. Acrylic",
    illumination: "Internal LED Face-Lit Push-Through",
    imageUrl: "/images/monument-sign.jpg",
    visualStyle: {
      bgPrimary: "#111827",
      bgSecondary: "#334155",
      accentColor: "#3b82f6",
      signText: "MERIDIAN",
      subText: "MEDICAL PLAZA | 170+ MPH SPEC",
      signKind: "monument",
    },
  },
  {
    id: "proj-03",
    title: "Northstar Financial - Reverse Channel Halo Letters",
    client: "Northstar Credit Union",
    category: "reverse-channel-letters",
    categoryLabel: "Reverse Channel Letter Signs",
    location: "Boca Raton, FL",
    dimensions: "14 ft W x 2.8 ft H",
    year: "2026",
    featured: true,
    summary:
      "Reverse channel letters crafted from 304 stainless steel, standoff-mounted 1.5 inches from stone fascia for a crisp architectural halo.",
    materials: "304 Stainless Steel Returns, Brushed Chrome, Polycarbonate Backs",
    illumination: "Halo-Lit 4000K Architectural LED",
    imageUrl: "/images/channel-letters.jpg",
    visualStyle: {
      bgPrimary: "#1c1917",
      bgSecondary: "#292524",
      accentColor: "#93c5fd",
      signText: "NORTHSTAR",
      subText: "REVERSE CHANNEL LETTERS",
      signKind: "channel",
    },
  },
  {
    id: "proj-04",
    title: "Atlantic Horizon - Backlit 316 Stainless Yacht Sign",
    client: "Private Charter Fleet",
    category: "yacht-signs",
    categoryLabel: "Yacht Signs",
    location: "Miami Beach, FL",
    dimensions: "9 ft W x 1.8 ft H",
    year: "2026",
    featured: true,
    summary:
      "Mirror-polished 316L marine stainless steel yacht lettering with IP68 waterproof RGBW LED halo illumination wired to 24V DC.",
    materials: "316L Marine Stainless Steel, Cast Opal Acrylic, IP68 LEDs",
    illumination: "24V DC Marine Waterproof Halo LED",
    imageUrl: "/images/boat-yacht.jpg",
    visualStyle: {
      bgPrimary: "#0f172a",
      bgSecondary: "#1e3a8a",
      accentColor: "#cbd5e1",
      signText: "ATLANTIC HORIZON",
      subText: "MARINE 316 STAINLESS",
      signKind: "channel",
    },
  },
  {
    id: "proj-05",
    title: "VCG Illuminated Chrome & Neon Cabinet Sign",
    client: "VCG Showroom Display",
    category: "led-digital-signage",
    categoryLabel: "LED Digital Signage",
    location: "Oakland Park, FL",
    dimensions: "8 ft W x 3 ft H",
    year: "2026",
    featured: false,
    summary:
      "Brushed chrome aluminum cabinet with gooseneck lighting, bright perimeter neon accent, and dimensional chrome face letters.",
    materials: "Brushed Chrome Aluminum, Gooseneck Fixtures, High-Output LED",
    illumination: "Perimeter Glow + Overhead Architectural Spots",
    imageUrl: "/images/vcg-chrome-sign.png",
    visualStyle: {
      bgPrimary: "#090d16",
      bgSecondary: "#1e293b",
      accentColor: "#f97316",
      signText: "VCG",
      subText: "VISUAL COMMUNICATION GROUP",
      signKind: "dimensional",
    },
  },
  {
    id: "proj-06",
    title: "Crossroads Commerce Center - 24 ft Corridor Billboard & Pole Sign",
    client: "Crossroads Commercial Realty",
    category: "billboards",
    categoryLabel: "Billboards & Pole Signs",
    location: "West Palm Beach, FL",
    dimensions: "9 ft W x 24 ft H",
    year: "2025",
    featured: false,
    summary:
      "Twin-steel structural pole sign with brushed aluminum pole covers, royal blue header cabinet, and 170+ MPH PE-stamped engineering.",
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
    id: "proj-07",
    title: "Coral Reef Marine - Custom Boat Wrap & Apparel Kit",
    client: "Coral Reef Charters",
    category: "apparel",
    categoryLabel: "Apparel (Embroidery, Screen Printing & Sublimation)",
    location: "Key Largo, FL",
    dimensions: "48 UPF Shirts + Caps",
    year: "2026",
    featured: false,
    summary:
      "Full dye-sublimated UV fishing shirts, Tajima embroidered captain caps, and screen-printed dock crew tees.",
    materials: "UPF 50+ Moisture-Wicking Poly, Tajima Embroidery Thread",
    illumination: "N/A",
    imageUrl: "/images/vcg-apparel.png",
    visualStyle: {
      bgPrimary: "#0f172a",
      bgSecondary: "#1d4ed8",
      accentColor: "#f97316",
      signText: "CORAL REEF",
      subText: "EMBROIDERY & SUBLIMATION",
      signKind: "fleet",
    },
  },
  {
    id: "proj-08",
    title: "Harbor Plaza - Storefront Channel Letters & Vinyl Banners",
    client: "Harbor Retail Group",
    category: "channel-letters",
    categoryLabel: "Channel Letters",
    location: "Pompano Beach, FL",
    dimensions: "16 ft W x 3 ft H",
    year: "2026",
    featured: false,
    summary:
      "Raceway-mounted front-lit channel letters paired with wind-slit grand opening vinyl banners installed by VCG field crews.",
    materials: "0.063 in. Aluminum Returns, Cast Acrylic, 13oz Scrim Vinyl",
    illumination: "Front-Lit 6500K LED",
    imageUrl: "/images/vcg-channel-real.jpg",
    visualStyle: {
      bgPrimary: "#0f172a",
      bgSecondary: "#1e293b",
      accentColor: "#2563eb",
      signText: "HARBOR PLAZA",
      subText: "170+ MPH CHANNEL LETTERS",
      signKind: "channel",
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
    "reverse-channel-letters": { basePrice: 1450, ratePerSqFt: 96 },
    "monument-signs": { basePrice: 3200, ratePerSqFt: 115 },
    "billboards": { basePrice: 5800, ratePerSqFt: 135 },
    "led-digital-signage": { basePrice: 6500, ratePerSqFt: 195 },
    "neon-signs": { basePrice: 750, ratePerSqFt: 72 },
    "box-signs": { basePrice: 1150, ratePerSqFt: 78 },
    "blade-signs": { basePrice: 980, ratePerSqFt: 85 },
    "awnings": { basePrice: 1850, ratePerSqFt: 68 },
    "parking-lot": { basePrice: 195, ratePerSqFt: 24 },
    "national-brands": { basePrice: 2500, ratePerSqFt: 85 },
    "fleet-wraps": { basePrice: 1450, ratePerSqFt: 22 },
    "auto-dealerships": { basePrice: 2800, ratePerSqFt: 78 },
    "boat-wraps": { basePrice: 1850, ratePerSqFt: 28 },
    "yacht-signs": { basePrice: 1950, ratePerSqFt: 145 },
    "banners": { basePrice: 185, ratePerSqFt: 9 },
    "real-estate-signs": { basePrice: 240, ratePerSqFt: 18 },
    "sandwich-boards": { basePrice: 165, ratePerSqFt: 16 },
    "yard-signs": { basePrice: 120, ratePerSqFt: 12 },
    "retail-signs": { basePrice: 320, ratePerSqFt: 28 },
    "window-graphics": { basePrice: 220, ratePerSqFt: 18 },
    "apparel": { basePrice: 280, ratePerSqFt: 14 },
    "custom-fabrication-welding": { basePrice: 1650, ratePerSqFt: 95 },
    "repair-and-service": { basePrice: 350, ratePerSqFt: 35 },
    "international-shipping": { basePrice: 2400, ratePerSqFt: 98 },
  },
};

export const INITIAL_ORDERS: OrderSubmission[] = [
  {
    id: "VCG-2026-1042",
    createdAt: "2026-12-01 10:14 AM",
    customerName: "Marcus Vance",
    companyName: "Vance Tooling Corp",
    email: "mvance@vancetooling.com",
    phone: "(954) 555-0194",
    cityState: "Fort Lauderdale, FL",
    signType: "channel-letters",
    signTypeLabel: "Channel Letters",
    signText: "VANCE TOOLING",
    tagline: "CNC AEROSPACE MANUFACTURING",
    fontName: "Oswald",
    paletteName: "Brushed Chrome & Royal Blue",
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
    notes: "170+ MPH Broward County permit package required.",
  },
  {
    id: "VCG-2026-1043",
    createdAt: "2026-12-02 03:42 PM",
    customerName: "Elena Rostova",
    companyName: "Oakridge Dental Specialists",
    email: "office@oakridgedental.org",
    phone: "(954) 555-0138",
    cityState: "Oakland Park, FL",
    signType: "monument-signs",
    signTypeLabel: "Monument Signs",
    signText: "OAKRIDGE DENTAL",
    tagline: "IMPLANT & COSMETIC CARE",
    fontName: "Montserrat",
    paletteName: "Obsidian Chrome & Orange Pop",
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
    notes: "Customer paid $250 via Bank of America Zelle. Awaiting confirmation.",
  },
  {
    id: "VCG-2026-1044",
    createdAt: "2026-12-03 09:05 AM",
    customerName: "Derrick Cole",
    companyName: "Titan Marine & Yachts",
    email: "dcole@titanmarine.com",
    phone: "(305) 555-0177",
    cityState: "Miami, FL",
    signType: "yacht-signs",
    signTypeLabel: "Yacht Signs",
    signText: "SEA SOVEREIGN",
    tagline: "MIAMI BEACH, FL",
    fontName: "Oswald",
    paletteName: "Brushed Chrome & Royal Blue",
    mountingStyle: "Marine Hull / Transom Standoffs",
    widthFt: 9,
    heightFt: 2,
    illumination: "halo-lit",
    includeInstallEstimate: true,
    estimatedLow: 4860,
    estimatedHigh: 5620,
    depositPaid: 250,
    paymentMethod: "PayPal",
    status: "Deposit Paid",
    watermarkedPreviewUrl: "",
    uploadedLogoName: "titan-crest.png",
    notes: "24V DC marine halo backlit transom letters.",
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
