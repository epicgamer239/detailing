export const business = {
  name: "AJ Car Detailing",
  phoneDisplay: "(703) 936-1803",
  phoneTel: "+17039361803",
  email: "ajcardetailz@gmail.com",
  site: "https://ajcardetailz.com",
  city: "Ashburn",
  region: "Virginia",
  founded: "March 2026",
  serviceArea: "Loudoun County and Fairfax County",
  placeId: "ChIJP5ktxc-ZZkgR7e8YlZ8tsWE",
  instagram: "https://www.instagram.com/p/DcC-QsAjYEq/",
  googleRating: "5.0",
  googleReviewCount: 13,
  hoursWeekday: "Monday–Friday: 5:00 PM–9:00 PM",
  hoursWeekend: "Saturday–Sunday: 9:00 AM–9:00 PM",
};

export const hoursLines = [business.hoursWeekday, business.hoursWeekend];

export const googleProfileUrl = `https://www.google.com/maps/search/?api=1&query=AJ+Car+Detailing&query_place_id=${business.placeId}`;

const photoFocusByFile: Record<string, string> = {
  "paint-correction.jpg": "center 74%",
  "work-02.jpg": "center 58%",
  "work-03.jpg": "center 42%",
  "work-04.jpg": "center 48%",
  "work-06.jpg": "center 42%",
  "work-07.jpg": "center 78%",
  "work-08.jpg": "center 82%",
  "work-09.jpg": "center 76%",
  "work-10.jpg": "center 82%",
  "work-11.jpg": "center 36%",
  "work-12.jpg": "center 55%",
  "exterior-detail.jpg": "center 90%",
  "full-detail.jpg": "center 38%",
  "paint-finish.jpg": "center 78%",
  "interior-detail.jpg": "center 46%",
  "hero-detail-03.jpg": "center 48%",
  "hero-main.jpg": "center 42%",
  "on-site.jpg": "center 42%",
};

export function photoFocus(src: string) {
  const file = src.split("/").pop() ?? "";
  return photoFocusByFile[file] ?? "center 50%";
}

export type ServiceCategory = "interior" | "exterior" | "package" | "specialty" | "addon";

export interface Service {
  slug: string;
  name: string;
  price: number | null;
  summary: string;
  description: string;
  includes: string[];
  basedOn?: string;
  combines?: string[];
  category: ServiceCategory;
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  cta: string;
  hasPage: boolean;
  featured?: boolean;
}

const basicInteriorIncludes = [
  "Full interior vacuum",
  "Carpet vacuuming",
  "Floor mat vacuuming",
  "Seat vacuuming",
  "Under-seat vacuuming",
  "Trunk and cargo area vacuuming",
  "Dashboard cleaning",
  "Center console cleaning",
  "Cup holder cleaning",
  "Door panel cleaning",
  "Steering wheel cleaning",
  "Interior trim wipe down",
  "Light dust removal",
  "Interior glass cleaning",
  "Final quality inspection",
];

const premiumInteriorExtras = [
  "Complete interior steam treatment",
  "Carpet shampooing",
  "Carpet extraction",
  "Cloth seat shampooing",
  "Cloth seat extraction",
  "Deep stain treatment",
  "Detailed vent cleaning",
  "Crevice detailing",
  "Storage compartment cleaning",
  "Deep cup holder cleaning",
  "Odor reduction treatment",
  "Interior sanitization",
  "Final restoration inspection",
];

const basicExteriorIncludes = [
  "Pre-foam treatment",
  "Hand wash",
  "Wheel cleaning",
  "Tire cleaning",
  "Wheel well cleaning",
  "Door jamb wipe down",
  "Bug removal",
  "Exterior glass cleaning",
  "Microfiber drying",
  "Tire dressing",
  "One-month wax protection",
  "Final exterior inspection",
];

const premiumExteriorExtras = [
  "Iron decontamination treatment",
  "Clay bar treatment",
  "Bonded contaminant removal",
  "Paint surface decontamination",
  "Enhanced paint gloss",
  "Increased paint smoothness",
  "Three-month paint sealant",
  "Advanced paint protection",
  "Final exterior inspection",
];

export const services: Service[] = [
  {
    slug: "basic-interior",
    name: "Basic Interior",
    price: 119,
    summary: "A careful refresh for an interior that is already in decent condition.",
    description:
      "Designed for customers looking to refresh and maintain an already decent interior condition. Basic Interior is a maintenance detail: thorough vacuuming, surface cleaning, and interior glass, finished with a quality inspection.",
    includes: basicInteriorIncludes,
    category: "interior",
    image: "/images/work/interior-detail.jpg",
    imageAlt: "Hands cleaning a leather steering wheel during an interior detail",
    seoTitle: "Interior Car Detailing Ashburn VA | Basic Interior from $119",
    seoDescription:
      "Basic interior detailing in Ashburn, Loudoun County, and Fairfax County. Vacuum, surface cleaning, and interior glass, starting at $119. Request a free quote.",
    cta: "Get a Free Quote",
    hasPage: true,
    featured: true,
  },
  {
    slug: "basic-exterior",
    name: "Basic Exterior",
    price: 59,
    summary: "Routine maintenance and a safe hand wash, finished with one-month wax protection.",
    description:
      "Designed for routine maintenance and safe washing of the vehicle. Basic Exterior is a hand wash with wheels, tires, jambs, glass, and a one-month wax.",
    includes: basicExteriorIncludes,
    category: "exterior",
    image: "/images/work/exterior-detail.jpg",
    imageAlt: "Foam rinsing off the rear of a blue sports car during an exterior detail",
    seoTitle: "Exterior Car Detailing Northern Virginia | Basic Exterior from $59",
    seoDescription:
      "Basic exterior detailing for Loudoun and Fairfax County. Hand wash, wheels, glass, and one-month wax protection, starting at $59.",
    cta: "Get a Free Quote",
    hasPage: true,
    featured: true,
  },
  {
    slug: "basic-in-out",
    name: "Basic In & Out",
    price: 149,
    summary: "The entry-level complete detail: Basic Interior and Basic Exterior together.",
    description:
      "Combines the Basic Interior and Basic Exterior packages. This is the primary entry-level complete detailing package for customers who want both the interior and exterior cleaned without deep restoration.",
    includes: [],
    combines: ["basic-interior", "basic-exterior"],
    category: "package",
    image: "/images/work/full-detail.jpg",
    imageAlt: "A driveway detail underway on a blue sports car, with interior vacuuming and wheel cleaning",
    seoTitle: "Basic In and Out Car Detail Ashburn | Starting at $149",
    seoDescription:
      "Basic in-and-out detailing combines interior and exterior maintenance. Starting at $149 in Loudoun and Fairfax County. Request a free quote.",
    cta: "Get a Free Quote",
    hasPage: true,
    featured: true,
  },
  {
    slug: "premium-interior",
    name: "Premium Interior",
    price: 199,
    summary: "Deep restoration for interiors that need more than a maintenance clean.",
    description:
      "Designed for vehicles requiring significant interior attention. Premium Interior includes the full Basic Interior service, then adds steam, shampoo and extraction, stain treatment, crevice work, odor reduction, and sanitization.",
    includes: premiumInteriorExtras,
    basedOn: "basic-interior",
    category: "interior",
    image: "/images/work/work-02.jpg",
    imageAlt: "Hyundai Palisade front cabin after interior detailing",
    seoTitle: "Premium Interior Detailing Loudoun County | Starting at $199",
    seoDescription:
      "Premium interior detailing with steam, shampoo, extraction, and stain treatment. Starting at $199. Serving Ashburn, Loudoun County, and Fairfax County.",
    cta: "Get a Free Quote",
    hasPage: true,
    featured: true,
  },
  {
    slug: "premium-exterior",
    name: "Premium Exterior",
    price: 99,
    summary: "Decontamination and a three-month sealant for smoother, glossier paint.",
    description:
      "Designed for customers seeking improved paint smoothness, gloss, and protection. Premium Exterior includes the Basic Exterior service plus iron decontamination, clay, and a three-month paint sealant.",
    includes: premiumExteriorExtras,
    basedOn: "basic-exterior",
    category: "exterior",
    image: "/images/work/paint-finish.jpg",
    imageAlt: "Water sitting across the hood of a blue sports car after exterior finishing",
    seoTitle: "Premium Exterior Detailing Fairfax County | Starting at $99",
    seoDescription:
      "Premium exterior detailing with decontamination, clay, and a three-month sealant. Starting at $99 across Loudoun and Fairfax County.",
    cta: "Get a Free Quote",
    hasPage: true,
    featured: true,
  },
  {
    slug: "premium-in-out",
    name: "Premium In & Out",
    price: 249,
    summary: "The full interior and exterior transformation for neglected or seasonal resets.",
    description:
      "Combines Premium Interior and Premium Exterior services. Recommended for neglected vehicles, seasonal cleaning, preparing a vehicle for sale, or a comprehensive interior and exterior transformation.",
    includes: [],
    combines: ["premium-interior", "premium-exterior"],
    category: "package",
    image: "/images/work/on-site.jpg",
    imageAlt: "A driveway detail underway with interior vacuuming and wheel cleaning",
    seoTitle: "Premium In and Out Detail Northern Virginia | Starting at $249",
    seoDescription:
      "Premium in-and-out detailing combines deep interior restoration and exterior decontamination. Starting at $249. Free quote from AJ Car Detailing.",
    cta: "Get a Free Quote",
    hasPage: true,
    featured: true,
  },
  {
    slug: "paint-correction",
    name: "Paint Correction",
    price: null,
    summary: "Machine polishing to reduce swirls, oxidation, and light clear-coat scratches.",
    description:
      "Paint correction is a specialized machine polishing service designed to reduce swirl marks, oxidation, light scratches, wash marring, and other paint defects. A multi-step polishing process may be used depending on the vehicle's paint condition. Because every vehicle is different, an inspection is required before pricing can be provided.",
    includes: [
      "Paint inspection before any polishing",
      "Wash and decontamination so polishing is done on a clean surface",
      "Machine polishing matched to the paint condition",
      "Multi-step correction when the paint needs it",
      "Focus on swirl marks, oxidation, wash marring, and light scratches",
    ],
    category: "specialty",
    image: "/images/work/paint-correction.jpg",
    imageAlt: "Dark Mercedes-Benz paint showing clear reflections of a building",
    seoTitle: "Paint Correction Loudoun County | Custom Quote",
    seoDescription:
      "Paint correction in Loudoun and Fairfax County to reduce swirls, oxidation, and light scratches. Pricing follows an inspection. Request a custom quote.",
    cta: "Contact Us for a Custom Paint Correction Quote",
    hasPage: true,
  },
  {
    slug: "pet-hair",
    name: "Pet Hair Removal",
    price: null,
    summary: "Specialized removal of stubborn pet hair in carpets, seats, mats, and cargo areas.",
    description:
      "Specialized removal of stubborn pet hair embedded in carpets, seats, floor mats, and cargo areas. Heavy hair adds time and is priced with your quote.",
    includes: ["Carpets", "Seats", "Floor mats", "Cargo areas"],
    category: "addon",
    image: "/images/work/work-02.jpg",
    imageAlt: "Vehicle cabin floor and seats prepared for interior cleaning",
    seoTitle: "Pet Hair Removal | AJ Car Detailing",
    seoDescription: "Pet hair removal added to an AJ Car Detailing interior service.",
    cta: "Get a Free Quote",
    hasPage: false,
  },
  {
    slug: "stain-removal",
    name: "Stain Removal",
    price: null,
    summary: "Targeted cleaning for difficult spills on carpets, upholstery, and cloth seats.",
    description:
      "Targeted cleaning procedures for difficult spills and stains affecting carpets, upholstery, and cloth seats. Not every stain can be removed completely. The quote will say what is realistic.",
    includes: ["Carpets", "Upholstery", "Cloth seats"],
    category: "addon",
    image: "/images/work/work-10.jpg",
    imageAlt: "Toyota Corolla interior during an in-and-out detail with stain removal",
    seoTitle: "Stain Removal | AJ Car Detailing",
    seoDescription: "Stain removal for carpets and cloth seats, quoted with your detail.",
    cta: "Get a Free Quote",
    hasPage: false,
  },
];

export const pageServices = services.filter((service) => service.hasPage);
export const featuredServices = services.filter((service) => service.featured);
export const addons = services.filter((service) => service.category === "addon");

export function serviceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function priceLabel(service: Service) {
  return service.price == null ? "Custom quote" : `Starting at $${service.price}`;
}

export function includedGroups(service: Service): { title: string; items: string[] }[] {
  if (service.combines?.length) {
    return service.combines.flatMap((slug) => {
      const combined = serviceBySlug(slug);
      if (!combined) return [];
      return includedGroups(combined).map((group) => ({
        title: group.title === "Included" ? combined.name : `${combined.name} — ${group.title}`,
        items: group.items,
      }));
    });
  }

  const groups: { title: string; items: string[] }[] = [];
  if (service.basedOn) {
    const base = serviceBySlug(service.basedOn);
    if (base) groups.push({ title: `Everything in ${base.name}`, items: base.includes });
  }
  if (service.includes.length) {
    groups.push({
      title: service.basedOn ? "Also included" : "Included",
      items: service.includes,
    });
  }
  return groups;
}

export const SIZE_INCREMENT = 20;

export const vehicles = [
  { id: "sedan", label: "Sedan", sizeStep: 0, sizeLabel: "Compact" },
  { id: "coupe", label: "Coupe", sizeStep: 0, sizeLabel: "Compact" },
  { id: "hatchback", label: "Hatchback", sizeStep: 0, sizeLabel: "Compact" },
  { id: "small-suv", label: "Small SUV", sizeStep: 1, sizeLabel: "Small SUV" },
  { id: "large-suv", label: "Large SUV", sizeStep: 2, sizeLabel: "Large SUV" },
  { id: "truck", label: "Pickup Truck", sizeStep: 3, sizeLabel: "Pickup Truck" },
  { id: "minivan", label: "Minivan", sizeStep: 4, sizeLabel: "Minivan" },
] as const;

export function vehicleById(id: string) {
  return vehicles.find((vehicle) => vehicle.id === id);
}

export function startingPriceFor(base: number, vehicleId?: string | null) {
  const vehicle = vehicleId ? vehicleById(vehicleId) : undefined;
  return base + (vehicle?.sizeStep ?? 0) * SIZE_INCREMENT;
}

export const smartWash = {
  slug: "smart-wash",
  name: "Smart Wash Program",
  price: 99,
  summary:
    "Recurring monthly interior and exterior maintenance for customers who have already purchased an interior or exterior detailing package.",
};

export const interiorCompare = [
  ...basicInteriorIncludes.map((name) => ({ name, basic: true, premium: true })),
  ...premiumInteriorExtras.map((name) => ({ name, basic: false, premium: true })),
];

export const exteriorCompare = [
  ...basicExteriorIncludes.map((name) => ({ name, basic: true, premium: true })),
  ...premiumExteriorExtras.map((name) => ({ name, basic: false, premium: true })),
];

export interface Town {
  slug: string;
  name: string;
  county: "Loudoun County" | "Fairfax County";
  blurb: string;
  detail: string;
}

export const towns: Town[] = [
  {
    slug: "ashburn",
    name: "Ashburn",
    county: "Loudoun County",
    blurb: "Home base. Driveways across Ashburn Village, Broadlands, and Brambleton are regular stops.",
    detail:
      "AJ Car Detailing is based in Ashburn. Interior, exterior, and paint correction are available at your home or workplace, with starting prices published for the maintenance and premium packages.",
  },
  {
    slug: "leesburg",
    name: "Leesburg",
    county: "Loudoun County",
    blurb: "Historic Leesburg and the surrounding neighborhoods are on the regular Loudoun route.",
    detail:
      "Leesburg vehicle owners can request the same mobile interior and exterior packages offered in Ashburn. Share the vehicle and the service you want, and the quote comes back by phone or email.",
  },
  {
    slug: "sterling",
    name: "Sterling",
    county: "Loudoun County",
    blurb: "Sterling sits a short drive from Ashburn and is covered with the rest of Loudoun County.",
    detail:
      "Sterling details are mobile. Basic and premium packages, plus paint correction by inspection, are available throughout the community.",
  },
  {
    slug: "broadlands",
    name: "Broadlands",
    county: "Loudoun County",
    blurb: "Broadlands is part of the Ashburn service area and is covered on normal routes.",
    detail:
      "Broadlands residents can request interior refreshes, exterior washes, or a full in-and-out detail at the driveway. Starting prices match the packages published for the rest of Loudoun County.",
  },
  {
    slug: "brambleton",
    name: "Brambleton",
    county: "Loudoun County",
    blurb: "Brambleton driveways are within the Loudoun County service area.",
    detail:
      "From a maintenance wash to a premium interior reset, Brambleton vehicles are detailed on site. Send the year, make, and model with the quote request so the estimate matches the vehicle.",
  },
  {
    slug: "lansdowne",
    name: "Lansdowne",
    county: "Loudoun County",
    blurb: "Lansdowne is covered with Leesburg and the rest of eastern Loudoun.",
    detail:
      "Lansdowne customers get the same package menu: basic and premium interior, exterior, and in-and-out details, with paint correction quoted after a look at the paint.",
  },
  {
    slug: "herndon",
    name: "Herndon",
    county: "Fairfax County",
    blurb: "Herndon is the closest Fairfax County community on the route from Ashburn.",
    detail:
      "Herndon is served for mobile interior and exterior detailing. If the vehicle is an SUV, truck, or minivan, note that on the quote form so sizing is handled in the estimate rather than at the curb.",
  },
  {
    slug: "reston",
    name: "Reston",
    county: "Fairfax County",
    blurb: "Reston homes and offices along the Dulles corridor are inside the Fairfax County area.",
    detail:
      "Reston detailing is mobile. Choose a published package or ask for paint correction. Every request is answered with a personalized estimate, not an online booking.",
  },
  {
    slug: "great-falls",
    name: "Great Falls",
    county: "Fairfax County",
    blurb: "Great Falls is covered for customers in northern Fairfax County.",
    detail:
      "Great Falls vehicles, including larger SUVs, can be detailed on site. Premium packages are a fit for seasonal resets and sale preparation. Pricing still starts from the published package and is confirmed in the quote.",
  },
  {
    slug: "fairfax",
    name: "Fairfax",
    county: "Fairfax County",
    blurb: "Fairfax city and the nearby Fairfax County neighborhoods are within the service area.",
    detail:
      "Fairfax customers can request any published package. The site lists starting prices only. The follow-up quote is the number to use, because condition and vehicle size change the work.",
  },
];

export type GalleryCategory =
  | "all"
  | "interior"
  | "exterior"
  | "paint"
  | "before-after";

export interface GalleryItem {
  id: string;
  title: string;
  vehicle: string;
  service: string;
  description: string;
  category: Exclude<GalleryCategory, "all" | "before-after"> | "before-after";
  categories: GalleryCategory[];
  image: string;
  alt: string;
  video?: string;
  before?: string;
  after?: string;
}

export const gallery: GalleryItem[] = [
  {
    id: "mercedes-hood",
    title: "Mercedes-Benz hood reflections",
    vehicle: "Mercedes-Benz",
    service: "Exterior finishing",
    description: "Clear reflections across the hood after exterior work.",
    category: "paint",
    categories: ["all", "exterior", "paint"],
    image: "/images/work/paint-correction.jpg",
    alt: "Mercedes-Benz hood with sharp building reflections in the paint",
    video: "/videos/work-01.mp4",
  },
  {
    id: "palisade-cabin",
    title: "Palisade cabin",
    vehicle: "Hyundai Palisade",
    service: "Interior detailing",
    description: "Front cabin of a Hyundai Palisade after interior cleaning.",
    category: "interior",
    categories: ["all", "interior"],
    image: "/images/work/work-02.jpg",
    alt: "Hyundai Palisade driver seat, dash, and floor mats after an interior detail",
    video: "/videos/work-02.mp4",
  },
  {
    id: "mobile-exterior",
    title: "Mobile exterior",
    vehicle: "Customer vehicle",
    service: "Exterior detailing",
    description: "Exterior work filmed on a customer vehicle.",
    category: "exterior",
    categories: ["all", "exterior"],
    image: "/images/work/work-03.jpg",
    alt: "Exterior detailing on a customer vehicle",
    video: "/videos/work-03.mp4",
  },
  {
    id: "odyssey-cabin",
    title: "Odyssey cabin",
    vehicle: "Honda Odyssey",
    service: "Interior detailing",
    description: "Cabin work on a Honda Odyssey.",
    category: "interior",
    categories: ["all", "interior"],
    image: "/images/work/work-04.jpg",
    alt: "Honda Odyssey interior during detailing",
    video: "/videos/work-04.mp4",
  },
  {
    id: "silver-sedan",
    title: "Silver sedan",
    vehicle: "Mercedes-Benz",
    service: "Exterior detailing",
    description: "A silver Mercedes-Benz sedan during a mobile exterior detail.",
    category: "exterior",
    categories: ["all", "exterior"],
    image: "/images/work/work-11.jpg",
    alt: "Silver Mercedes-Benz sedan on a wet driveway during a mobile exterior detail",
  },
  {
    id: "leather",
    title: "Leather care",
    vehicle: "Customer vehicle",
    service: "Interior detailing",
    description: "Leather and interior surfaces during a detail.",
    category: "interior",
    categories: ["all", "interior"],
    image: "/images/work/work-06.jpg",
    alt: "Interior leather care on a customer vehicle",
    video: "/videos/work-06.mp4",
  },
  {
    id: "wheel-wash",
    title: "Sports car wash",
    vehicle: "Sports car",
    service: "Exterior detailing",
    description: "Foam and rinse on a blue sports car during a mobile exterior detail.",
    category: "exterior",
    categories: ["all", "exterior"],
    image: "/images/work/exterior-detail.jpg",
    alt: "Rear of a blue sports car covered in foam during a hand wash",
  },
  {
    id: "driveway",
    title: "Driveway detail",
    vehicle: "Sports car",
    service: "Interior and exterior",
    description: "A full driveway visit with interior vacuuming and wheel cleaning happening together.",
    category: "exterior",
    categories: ["all", "interior", "exterior"],
    image: "/images/work/full-detail.jpg",
    alt: "Two people detailing a blue sports car in a residential driveway",
  },
  {
    id: "beading",
    title: "Water on paint",
    vehicle: "Sports car",
    service: "Exterior finish",
    description: "Water sitting on finished blue paint after exterior work.",
    category: "exterior",
    categories: ["all", "exterior"],
    image: "/images/work/paint-finish.jpg",
    alt: "Water droplets on the hood of a blue sports car",
  },
  {
    id: "steering",
    title: "Steering wheel cleaning",
    vehicle: "Customer vehicle",
    service: "Interior detailing",
    description: "Brush work on a leather steering wheel during an interior detail.",
    category: "interior",
    categories: ["all", "interior"],
    image: "/images/work/interior-detail.jpg",
    alt: "A detailing brush cleaning product off a black leather steering wheel",
  },
];

const hasBeforeAfter = gallery.some((item) => Boolean(item.before && item.after));

export const galleryFilters: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "interior", label: "Interior Detailing" },
  { id: "exterior", label: "Exterior Detailing" },
  { id: "paint", label: "Paint Correction" },
  ...(hasBeforeAfter ? [{ id: "before-after" as const, label: "Before & After" }] : []),
];

export const homeGallery = ["mercedes-hood", "palisade-cabin", "silver-sedan", "driveway"].map(
  (id) => gallery.find((item) => item.id === id)!,
);

export const workClips = [
  { src: "/videos/work-01.mp4", poster: "/images/work/work-01.jpg", label: "Mercedes Gloss" },
  { src: "/videos/work-02.mp4", poster: "/images/work/work-02.jpg", label: "Palisade Interior" },
  { src: "/videos/work-03.mp4", poster: "/images/work/work-03.jpg", label: "Mobile Exterior" },
  { src: "/videos/work-04.mp4", poster: "/images/work/work-04.jpg", label: "Odyssey Cabin" },
  { src: "/videos/work-05.mp4", poster: "/images/work/work-05.jpg", label: "Range Rover Gloss" },
  { src: "/videos/work-06.mp4", poster: "/images/work/work-06.jpg", label: "Leather Care" },
  { src: "/videos/work-07.mp4", poster: "/images/work/work-07.jpg", label: "Tesla Interior" },
  { src: "/videos/work-08.mp4", poster: "/images/work/work-08.jpg", label: "Lexus Interior" },
  { src: "/videos/work-09.mp4", poster: "/images/work/work-09.jpg", label: "Interior Finish" },
  { src: "/videos/work-10.mp4", poster: "/images/work/work-10.jpg", label: "Stain Removal" },
  { src: "/videos/work-11.mp4", poster: "/images/work/work-11.jpg", label: "Sedan Exterior" },
  { src: "/videos/work-12.mp4", poster: "/images/work/work-12.jpg", label: "Cabin Reset" },
];

export const quoteServices = [
  ...pageServices.map((service) => ({ slug: service.slug, name: service.name })),
  { slug: smartWash.slug, name: smartWash.name },
];

export const reviewExcerpts = [
  { theme: "Professional", quote: "Very professional…" },
  { theme: "Cooperative", quote: "…and super cooperative!" },
  { theme: "Good value", quote: "Good price for a good job…" },
  { theme: "Knowledgeable", quote: "…really know what they’re doing" },
];

export const processSteps = [
  {
    n: "01",
    title: "Request a Free Quote",
    text: "Send your name, city, vehicle, and the service you want. Call, email, or use the quote form. Nothing is charged and nothing is booked online.",
  },
  {
    n: "02",
    title: "Receive a Personalized Estimate",
    text: "AJ reviews the vehicle details and replies with an estimate. Starting prices on the site are not the final number.",
  },
  {
    n: "03",
    title: "Have Your Vehicle Professionally Detailed",
    text: "The detail is done with the products and steps the service calls for, at a pace that puts the result ahead of volume.",
  },
  {
    n: "04",
    title: "Enjoy the Results",
    text: "The best part of the job is the moment you see the vehicle finished. Care after the visit is part of the conversation if protection was part of the service.",
  },
];

export const whyPoints = [
  {
    title: "Quality Over Quantity",
    text: "Each vehicle receives careful attention rather than being rushed through a service.",
  },
  {
    title: "Attention to Detail",
    text: "Focus on areas that are frequently overlooked during ordinary vehicle cleaning.",
  },
  {
    title: "Professional Products and Equipment",
    text: "Appropriate detailing products and equipment for the service being performed.",
  },
  {
    title: "Customer Satisfaction",
    text: "Communication, clear expectations, and the experience of seeing the finished vehicle.",
  },
];

export const hotspots = [
  {
    id: "paint",
    title: "Exterior paint",
    text: "Washing, decontamination, and paint correction.",
    image: "/images/work/paint-correction.jpg",
    alt: "Mercedes-Benz paint with deep reflections",
  },
  {
    id: "wheels",
    title: "Wheels and tires",
    text: "Wheel cleaning, wheel wells, and tire dressing.",
    image: "/images/work/full-detail.jpg",
    alt: "Wheel cleaning during a driveway detail",
  },
  {
    id: "seats",
    title: "Interior seats",
    text: "Vacuuming, and on premium interiors, shampooing and extraction.",
    image: "/images/work/work-02.jpg",
    alt: "Front seats in a Hyundai Palisade",
  },
  {
    id: "carpets",
    title: "Carpets",
    text: "Vacuuming on every interior. Premium service adds shampoo, extraction, and stain treatment.",
    image: "/images/work/work-10.jpg",
    alt: "Floor mats and carpet in a Toyota Corolla",
  },
  {
    id: "glass",
    title: "Glass",
    text: "Interior and exterior glass cleaning, included with the interior and exterior packages.",
    image: "/images/work/paint-finish.jpg",
    alt: "Hood and windshield area of a blue sports car",
  },
];

export interface Faq {
  group: string;
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    group: "General Questions",
    q: "What areas do you service?",
    a: "AJ Car Detailing is based in Ashburn and serves Loudoun County and Fairfax County. That includes Ashburn, Leesburg, Sterling, Broadlands, Brambleton, Lansdowne, Herndon, Reston, Great Falls, and Fairfax.",
  },
  {
    group: "General Questions",
    q: "Do you offer mobile detailing?",
    a: "Yes. Detailing comes to your driveway or workplace inside the service area. This website does not ask you to schedule a bay or drop the vehicle at a shop.",
  },
  {
    group: "General Questions",
    q: "How long does a typical detail take?",
    a: "It depends on the vehicle, its condition, and the package. Maintenance details are planned as a single visit. Paint correction takes longer and is timed after the paint is inspected. The quote includes a time estimate.",
  },
  {
    group: "General Questions",
    q: "Do I need to provide water or electricity?",
    a: "For a standard mobile detail, AJ brings the equipment the service needs. If access at your location is limited, say so in the quote request so the visit can be planned around it.",
  },
  {
    group: "General Questions",
    q: "Do you detail SUVs, trucks, and larger vehicles?",
    a: "Yes. Sedans, coupes, hatchbacks, small and large SUVs, pickup trucks, and minivans are all accepted. Published starting prices are for a sedan, coupe, or hatchback. Each larger size category adds $20, and the personalized estimate confirms the final number.",
  },
  {
    group: "Pricing Questions",
    q: "Are the listed prices final?",
    a: "No. Every package price on this site is a starting price, not a guaranteed final price. Each larger vehicle-size category adds $20 to the published starting price. Paint correction is quoted only after an inspection.",
  },
  {
    group: "Pricing Questions",
    q: "Why might my vehicle cost more than the starting price?",
    a: "The published starting price is for a sedan, coupe, or hatchback. Each larger size category adds $20: small SUV, large SUV, pickup truck, then minivan. Condition, heavy soil, pet hair, and stains can still change the final quote. Add-on services are priced with the quote. The estimate you receive after the request is the price to rely on.",
  },
  {
    group: "Pricing Questions",
    q: "Do you offer customized detailing packages?",
    a: "Yes. Describe what you want done in the quote request. AJ can recommend a published package or a custom scope. Nothing is paid through the website.",
  },
  {
    group: "Service Questions",
    q: "What is the difference between Basic and Premium Interior Detailing?",
    a: "Basic Interior is a maintenance refresh for an interior already in decent shape: vacuuming, surface cleaning, trim, and glass. Premium Interior includes that work and adds steam, carpet and cloth shampoo with extraction, deep stain treatment, vent and crevice detailing, odor reduction, and sanitization.",
  },
  {
    group: "Service Questions",
    q: "What is the difference between wax and sealant?",
    a: "Basic Exterior finishes with a one-month wax. Premium Exterior finishes with a three-month paint sealant after decontamination and clay.",
  },
  {
    group: "Service Questions",
    q: "What is the Smart Wash Program?",
    a: "Smart Wash is recurring monthly interior and exterior maintenance for customers who have already purchased an interior or exterior detailing package. Pricing starts at $99 per month. Ask about it on the quote form, by phone, or by email.",
  },
  {
    group: "General Questions",
    q: "What are your hours?",
    a: "Monday–Friday: 5:00 PM–9:00 PM. Saturday–Sunday: 9:00 AM–9:00 PM.",
  },
  {
    group: "Service Questions",
    q: "Can you remove all stains?",
    a: "No. Many spills can be lightened or removed. Stains that have dyed the fiber, or that have been set for a long time, may not come out completely. The quote will be direct about what is realistic.",
  },
  {
    group: "Service Questions",
    q: "Can you completely remove pet hair?",
    a: "Pet hair removal targets hair embedded in carpets, seats, floor mats, and cargo areas. Heavy hair is quoted as an add-on because it takes extra time. The goal is thorough removal. Hair ground into damaged fibers may not come out entirely.",
  },
  {
    group: "Service Questions",
    q: "Does paint correction remove every scratch?",
    a: "No. Paint correction reduces swirl marks, oxidation, wash marring, and light scratches in the clear coat. A scratch that has cut through the clear coat, or one that would require removing too much clear coat, will not disappear completely.",
  },
  {
    group: "Quote Questions",
    q: "How do I request a quote?",
    a: "Use the quote form on the contact page, call (703) 936-1803, or email ajcardetailz@gmail.com. Tell us the city, the vehicle, and the service. There is no payment, deposit, or calendar on this website.",
  },
  {
    group: "Quote Questions",
    q: "How far in advance should I contact you?",
    a: "Write or call when you know you want the work done. Availability changes week to week. The reply to your quote request will include timing.",
  },
  {
    group: "Quote Questions",
    q: "What happens after I submit my quote request?",
    a: "You will see a confirmation on the site, and the request is emailed to AJ Car Detailing. AJ follows up by phone or email with a personalized estimate. You decide from there. The website does not take payment or lock in an appointment.",
  },
];

export const quoteDisclaimer =
  "Your estimate is not a final quote. Final pricing may vary depending on vehicle size, condition, and service requirements.";
