import type { MediaFitMode, VehicleCategorySlug } from "@/data/media-manifest";

export type { MediaFitMode, VehicleCategorySlug };

export interface VehicleCategoryInfo {
  slug: VehicleCategorySlug;
  name: string;
  shortDesc: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  category: VehicleCategorySlug;
  categoryLabel: string;
  seats: string | null; // null if unknown — never invented
  ac: boolean;
  idealFor: string[];
  features: string[];
  startingPriceLabel: string; // e.g. "From ₹2,400" or "Call for fare"
  priceOnRequest: boolean;
  description: string;
  primaryImage: string;
  images: {
    src: string;
    alt: string;
    view: "exterior" | "interior";
    focus?: string;
    fit?: MediaFitMode;
  }[];
  adminNote?: string | null;
  sortOrder: number;
  isPublished: boolean;
}

export interface TourTier {
  label: string;
  hoursKm: string;
  priceInr: number;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  destination: "Vizag Local" | "Araku Valley";
  durationLabel: string;
  vehicleName: string;
  vehicleSlug: string;
  seatsLabel: string;
  basePriceInr: number;
  priceTiers: TourTier[];
  stops: string[];
  inclusions: string[];
  exclusions: string[];
  note: string | null;
  heroImage: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  idealVehicles: string[];
  iconName:
    | "compass"
    | "mountain"
    | "route"
    | "plane"
    | "sparkles"
    | "users";
  image: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface ExploreAttraction {
  slug: string;
  name: string;
  region: "Visakhapatnam Coast & City" | "Araku Valley & Eastern Ghats";
  summary: string;
  highlightTag: string;
  image: string;
  relatedTourSlug?: string;
}

export interface Testimonial {
  id: string;
  customerName: string;
  location: string | null;
  tripType: string | null;
  rating: number;
  quote: string;
  isPublished: boolean;
}

export interface SiteSettings {
  businessName: string;
  contactPerson: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string; // digits only e.g. "916303617751"
  address: string;
  cityState: string;
  mapUrl: string;
  mapEmbedUrl: string;
  workingHours: string | null; // null if unconfirmed by owner
  heroHeadline: string;
  heroSubheadline: string;
  topBarText: string;
  socialFacebook: string | null;
  socialInstagram: string | null;
}

export type TripType =
  | "Local Sightseeing"
  | "Araku Package"
  | "One Way"
  | "Round Trip"
  | "Airport / Railway Transfer";

export interface BookingEnquiryPayload {
  tripType: TripType;
  pickup: string;
  destination: string;
  travelDate: string;
  returnDate?: string;
  pickupTime?: string;
  passengers: string;
  vehiclePreference: string;
  tourPackage?: string;
  name: string;
  mobile: string;
  notes?: string;
  website?: string; // honeypot
}
