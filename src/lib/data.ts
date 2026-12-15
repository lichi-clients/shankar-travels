import {
  MEDIA_PHOTOS,
  MEDIA_VIDEOS,
  type MediaPhotoEntry,
  type MediaVideoEntry,
  type VehicleCategorySlug,
} from "@/data/media-manifest";
import {
  EXPLORE_ATTRACTIONS,
  SERVICES_SEED,
  SITE_SETTINGS_SEED,
  TESTIMONIALS_SEED,
  TOURS_SEED,
  VEHICLES_SEED,
  VEHICLE_CATEGORIES,
} from "@/data/seed";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createAnonServerClient } from "@/lib/supabase/server";
import type {
  ExploreAttraction,
  ServiceItem,
  SiteSettings,
  Testimonial,
  TourPackage,
  TourTier,
  Vehicle,
  VehicleCategoryInfo,
} from "@/types/travel";

export { isSupabaseConfigured };

function stripPublicVehicle(v: Vehicle): Vehicle {
  return { ...v, adminNote: null };
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const supabase = createAnonServerClient();
  if (!supabase) return SITE_SETTINGS_SEED;

  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) return SITE_SETTINGS_SEED;

    return {
      businessName: data.business_name || SITE_SETTINGS_SEED.businessName,
      contactPerson: data.contact_person || SITE_SETTINGS_SEED.contactPerson,
      phoneDisplay: data.phone_display || SITE_SETTINGS_SEED.phoneDisplay,
      phoneHref: data.phone_href || SITE_SETTINGS_SEED.phoneHref,
      whatsappNumber: data.whatsapp_number || SITE_SETTINGS_SEED.whatsappNumber,
      address: data.address || SITE_SETTINGS_SEED.address,
      cityState: data.city_state || SITE_SETTINGS_SEED.cityState,
      mapUrl: data.map_url || SITE_SETTINGS_SEED.mapUrl,
      mapEmbedUrl: data.map_embed_url || SITE_SETTINGS_SEED.mapEmbedUrl,
      workingHours: data.working_hours ?? null,
      heroHeadline: data.hero_headline || SITE_SETTINGS_SEED.heroHeadline,
      heroSubheadline:
        data.hero_subheadline || SITE_SETTINGS_SEED.heroSubheadline,
      topBarText: data.top_bar_text || SITE_SETTINGS_SEED.topBarText,
      socialFacebook: data.social_facebook ?? null,
      socialInstagram: data.social_instagram ?? null,
    };
  } catch {
    return SITE_SETTINGS_SEED;
  }
}

export function getVehicleCategories(): VehicleCategoryInfo[] {
  return VEHICLE_CATEGORIES;
}

export async function getPublishedVehicles(): Promise<Vehicle[]> {
  const fallback = VEHICLES_SEED.filter((v) => v.isPublished)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map(stripPublicVehicle);

  const supabase = createAnonServerClient();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("vehicles")
      .select(
        "id, slug, name, category, category_label, seats, ac, ideal_for, features, starting_price_label, price_on_request, description, primary_image, images, sort_order, is_published"
      )
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return fallback;

    return data.map((row) => ({
      id: row.id,
      slug: row.slug,
      name: row.name,
      category: row.category as VehicleCategorySlug,
      categoryLabel: row.category_label,
      seats: row.seats ?? null,
      ac: Boolean(row.ac),
      idealFor: Array.isArray(row.ideal_for) ? row.ideal_for : [],
      features: Array.isArray(row.features) ? row.features : [],
      startingPriceLabel: row.starting_price_label || "Call for fare",
      priceOnRequest: Boolean(row.price_on_request),
      description: row.description || "",
      primaryImage: row.primary_image,
      images: Array.isArray(row.images) ? row.images : [],
      adminNote: null,
      sortOrder: row.sort_order ?? 0,
      isPublished: Boolean(row.is_published),
    }));
  } catch {
    return fallback;
  }
}

export async function getVehicleBySlug(
  slug: string
): Promise<Vehicle | undefined> {
  const list = await getPublishedVehicles();
  return list.find((v) => v.slug === slug);
}

export async function getPublishedTours(): Promise<TourPackage[]> {
  const fallback = TOURS_SEED.filter((t) => t.isPublished).sort(
    (a, b) => a.sortOrder - b.sortOrder
  );

  const supabase = createAnonServerClient();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("tours")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return fallback;

    return data.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      shortTitle: row.short_title,
      destination:
        row.destination === "Araku Valley" ? "Araku Valley" : "Vizag Local",
      durationLabel: row.duration_label,
      vehicleName: row.vehicle_name,
      vehicleSlug: row.vehicle_slug,
      seatsLabel: row.seats_label,
      basePriceInr: Number(row.base_price_inr),
      priceTiers: Array.isArray(row.price_tiers)
        ? (row.price_tiers as TourTier[])
        : [],
      stops: Array.isArray(row.stops) ? row.stops : [],
      inclusions: Array.isArray(row.inclusions) ? row.inclusions : [],
      exclusions: Array.isArray(row.exclusions) ? row.exclusions : [],
      note: row.note ?? null,
      heroImage: row.hero_image,
      sortOrder: row.sort_order ?? 0,
      isPublished: Boolean(row.is_published),
    }));
  } catch {
    return fallback;
  }
}

export async function getTourBySlug(
  slug: string
): Promise<TourPackage | undefined> {
  const list = await getPublishedTours();
  return list.find((t) => t.slug === slug);
}

export async function getPublishedServices(): Promise<ServiceItem[]> {
  const fallback = SERVICES_SEED.filter((s) => s.isPublished).sort(
    (a, b) => a.sortOrder - b.sortOrder
  );

  const supabase = createAnonServerClient();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return fallback;

    return data.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      shortDescription: row.short_description,
      description: row.description,
      highlights: Array.isArray(row.highlights) ? row.highlights : [],
      idealVehicles: Array.isArray(row.ideal_vehicles) ? row.ideal_vehicles : [],
      iconName: (row.icon_name || "compass") as ServiceItem["iconName"],
      image: row.image,
      sortOrder: row.sort_order ?? 0,
      isPublished: Boolean(row.is_published),
    }));
  } catch {
    return fallback;
  }
}

export async function getServiceBySlug(
  slug: string
): Promise<ServiceItem | undefined> {
  const list = await getPublishedServices();
  return list.find((s) => s.slug === slug);
}

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  const fallback = TESTIMONIALS_SEED.filter((t) => t.isPublished);

  const supabase = createAnonServerClient();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (error || !data) return fallback;

    return data.map((row) => ({
      id: row.id,
      customerName: row.customer_name,
      location: row.location ?? null,
      tripType: row.trip_type ?? null,
      rating: Number(row.rating ?? 5),
      quote: row.quote,
      isPublished: Boolean(row.is_published),
    }));
  } catch {
    return fallback;
  }
}

export function getExploreAttractions(): ExploreAttraction[] {
  return EXPLORE_ATTRACTIONS;
}

export function getGalleryPhotos(): MediaPhotoEntry[] {
  return MEDIA_PHOTOS.filter((p) => !p.excludeFromGallery && p.src)
    .sort((a, b) => {
      const score = (p: MediaPhotoEntry) =>
        (p.useForHero ? 4 : 0) +
        (p.view === "exterior" ? 2 : 0) +
        (!p.needsReview ? 1 : 0);
      return score(b) - score(a);
    })
    .map((p) => ({ ...p, reviewNote: null }));
}

export async function getGalleryPhotosAsync(): Promise<MediaPhotoEntry[]> {
  const fallback = getGalleryPhotos();
  const supabase = createAnonServerClient();
  if (!supabase) return fallback;

  try {
    let { data, error } = await supabase
      .from("gallery_items")
      .select(
        "id, title, src, thumb, category, view_type, orientation, width, height, focus, fit, exclude_from_gallery, needs_review"
      )
      .eq("media_type", "photo")
      .eq("is_published", true)
      .eq("exclude_from_gallery", false)
      .order("sort_order", { ascending: true });

    // Graceful fallback if Supabase schema predates the focus/fit columns
    if (error) {
      const retry = await supabase
        .from("gallery_items")
        .select(
          "id, title, src, thumb, category, view_type, orientation, width, height, exclude_from_gallery, needs_review"
        )
        .eq("media_type", "photo")
        .eq("is_published", true)
        .eq("exclude_from_gallery", false)
        .order("sort_order", { ascending: true });
      if (!retry.error && retry.data) {
        data = retry.data.map((r) => ({
          ...r,
          focus: "50% 60%",
          fit: r.orientation === "portrait" ? "contain-blur" : "cover",
        }));
        error = null;
      }
    }

    if (error || !data || data.length === 0) return fallback;

    return data.map((row) => ({
      id: row.id,
      code: row.id.replace(/^wa/i, ""),
      sourceFile: row.id,
      slug: row.id,
      src: row.src,
      thumb: row.thumb || row.src,
      category: row.category as VehicleCategorySlug,
      vehicleName: row.title,
      view: row.view_type === "interior" ? "interior" : "exterior",
      orientation: (row.orientation || "landscape") as
        | "landscape"
        | "portrait"
        | "square",
      width: row.width || 1200,
      height: row.height || 800,
      focus: row.focus || "50% 60%",
      fit: row.fit === "contain-blur" ? "contain-blur" : "cover",
      useForHero: false,
      excludeFromGallery: false,
      needsReview: Boolean(row.needs_review),
      reviewNote: null, // never pass internal review notes to public UI
    }));
  } catch {
    return fallback;
  }
}

export function getGalleryVideos(): MediaVideoEntry[] {
  return MEDIA_VIDEOS;
}

export async function getGalleryVideosAsync(): Promise<MediaVideoEntry[]> {
  const fallback = getGalleryVideos();
  const supabase = createAnonServerClient();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("gallery_items")
      .select(
        "id, title, src, category, orientation, poster, duration_sec, click_to_load"
      )
      .eq("media_type", "video")
      .eq("is_published", true)
      .eq("exclude_from_gallery", false)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return fallback;

    return data.map((row) => ({
      id: row.id,
      sourceFile: row.id,
      slug: row.id,
      title: row.title,
      category: row.category as VehicleCategorySlug,
      orientation:
        row.orientation === "portrait" ? "portrait" : ("landscape" as const),
      durationSec: row.duration_sec || 15,
      heavyCompress: Boolean(row.click_to_load),
      clickToLoad: Boolean(row.click_to_load),
      src: row.src,
      poster: row.poster || "",
      sizeMB: 1.5,
    }));
  } catch {
    return fallback;
  }
}

export function getHeroPhotos(): MediaPhotoEntry[] {
  return MEDIA_PHOTOS.filter((p) => p.useForHero && !p.excludeFromGallery);
}
