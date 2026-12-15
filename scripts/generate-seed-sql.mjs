import fs from 'node:fs';
import path from 'node:path';
import {
  SITE_SETTINGS_SEED,
  VEHICLES_SEED,
  TOURS_SEED,
  SERVICES_SEED,
} from '../src/data/seed.ts';
import {
  MEDIA_PHOTOS,
  MEDIA_VIDEOS,
} from '../src/data/media-manifest.ts';

function sqlStr(val) {
  if (val === null || val === undefined) return 'NULL';
  return `'${String(val).replace(/'/g, "''")}'`;
}

function sqlBool(val) {
  return val ? 'true' : 'false';
}

function sqlArr(arr) {
  if (!arr || arr.length === 0) return `ARRAY[]::text[]`;
  return `ARRAY[${arr.map((item) => sqlStr(item)).join(', ')}]::text[]`;
}

function sqlJson(obj) {
  return `${sqlStr(JSON.stringify(obj))}::jsonb`;
}

const lines = [];
lines.push('-- Shankar Travels — Seed Data (Generated from verified source data & media manifest)');
lines.push('-- Safe to run once (or re-run) in Supabase SQL Editor after schema.sql.');
lines.push('');

// 1. Site Settings
const s = SITE_SETTINGS_SEED;
lines.push('-- 1. Site Settings');
lines.push(`INSERT INTO public.site_settings (
  id, business_name, contact_person, phone_display, phone_href, whatsapp_number,
  address, city_state, map_url, map_embed_url, working_hours,
  hero_headline, hero_subheadline, top_bar_text, social_facebook, social_instagram
) VALUES (
  1, ${sqlStr(s.businessName)}, ${sqlStr(s.contactPerson)}, ${sqlStr(s.phoneDisplay)}, ${sqlStr(s.phoneHref)}, ${sqlStr(s.whatsappNumber)},
  ${sqlStr(s.address)}, ${sqlStr(s.cityState)}, ${sqlStr(s.mapUrl)}, ${sqlStr(s.mapEmbedUrl)}, ${sqlStr(s.workingHours)},
  ${sqlStr(s.heroHeadline)}, ${sqlStr(s.heroSubheadline)}, ${sqlStr(s.topBarText)}, ${sqlStr(s.socialFacebook)}, ${sqlStr(s.socialInstagram)}
)
ON CONFLICT (id) DO UPDATE SET
  business_name = EXCLUDED.business_name,
  contact_person = EXCLUDED.contact_person,
  phone_display = EXCLUDED.phone_display,
  phone_href = EXCLUDED.phone_href,
  whatsapp_number = EXCLUDED.whatsapp_number,
  address = EXCLUDED.address,
  city_state = EXCLUDED.city_state,
  map_url = EXCLUDED.map_url,
  map_embed_url = EXCLUDED.map_embed_url,
  hero_headline = EXCLUDED.hero_headline,
  hero_subheadline = EXCLUDED.hero_subheadline,
  top_bar_text = EXCLUDED.top_bar_text;`);
lines.push('');

// 2. Vehicles
lines.push('-- 2. Vehicles (5 categories, 19 vehicles)');
for (const v of VEHICLES_SEED) {
  lines.push(`INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  ${sqlStr(v.id)}, ${sqlStr(v.slug)}, ${sqlStr(v.name)}, ${sqlStr(v.category)}, ${sqlStr(v.categoryLabel)},
  ${sqlStr(v.seats)}, ${sqlBool(v.ac)}, ${sqlArr(v.idealFor)}, ${sqlArr(v.features)},
  ${sqlStr(v.startingPriceLabel)}, ${sqlBool(v.priceOnRequest)}, ${sqlStr(v.description)},
  ${sqlStr(v.primaryImage)}, ${sqlJson(v.images)}, ${sqlStr(v.adminNote ?? null)},
  ${v.sortOrder}, ${sqlBool(v.isPublished)}
)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  category_label = EXCLUDED.category_label,
  seats = EXCLUDED.seats,
  ac = EXCLUDED.ac,
  ideal_for = EXCLUDED.ideal_for,
  features = EXCLUDED.features,
  starting_price_label = EXCLUDED.starting_price_label,
  price_on_request = EXCLUDED.price_on_request,
  description = EXCLUDED.description,
  primary_image = EXCLUDED.primary_image,
  images = EXCLUDED.images,
  admin_note = EXCLUDED.admin_note,
  sort_order = EXCLUDED.sort_order,
  is_published = EXCLUDED.is_published;`);
}
lines.push('');

// 3. Tours
lines.push('-- 3. Tours & Packages (5 verified packages)');
for (const t of TOURS_SEED) {
  lines.push(`INSERT INTO public.tours (
  id, slug, title, short_title, destination, duration_label, vehicle_name, vehicle_slug,
  seats_label, base_price_inr, price_tiers, stops, inclusions, exclusions, note,
  hero_image, sort_order, is_published
) VALUES (
  ${sqlStr(t.id)}, ${sqlStr(t.slug)}, ${sqlStr(t.title)}, ${sqlStr(t.shortTitle)}, ${sqlStr(t.destination)},
  ${sqlStr(t.durationLabel)}, ${sqlStr(t.vehicleName)}, ${sqlStr(t.vehicleSlug)}, ${sqlStr(t.seatsLabel)},
  ${t.basePriceInr}, ${sqlJson(t.priceTiers)}, ${sqlArr(t.stops)}, ${sqlArr(t.inclusions)},
  ${sqlArr(t.exclusions)}, ${sqlStr(t.note)}, ${sqlStr(t.heroImage)}, ${t.sortOrder}, ${sqlBool(t.isPublished)}
)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  title = EXCLUDED.title,
  short_title = EXCLUDED.short_title,
  destination = EXCLUDED.destination,
  duration_label = EXCLUDED.duration_label,
  vehicle_name = EXCLUDED.vehicle_name,
  vehicle_slug = EXCLUDED.vehicle_slug,
  seats_label = EXCLUDED.seats_label,
  base_price_inr = EXCLUDED.base_price_inr,
  price_tiers = EXCLUDED.price_tiers,
  stops = EXCLUDED.stops,
  inclusions = EXCLUDED.inclusions,
  exclusions = EXCLUDED.exclusions,
  note = EXCLUDED.note,
  hero_image = EXCLUDED.hero_image,
  sort_order = EXCLUDED.sort_order,
  is_published = EXCLUDED.is_published;`);
}
lines.push('');

// 4. Services
lines.push('-- 4. Services (6 services)');
for (const srv of SERVICES_SEED) {
  lines.push(`INSERT INTO public.services (
  id, slug, title, short_description, description, highlights, ideal_vehicles,
  icon_name, image, sort_order, is_published
) VALUES (
  ${sqlStr(srv.id)}, ${sqlStr(srv.slug)}, ${sqlStr(srv.title)}, ${sqlStr(srv.shortDescription)},
  ${sqlStr(srv.description)}, ${sqlArr(srv.highlights)}, ${sqlArr(srv.idealVehicles)},
  ${sqlStr(srv.iconName)}, ${sqlStr(srv.image)}, ${srv.sortOrder}, ${sqlBool(srv.isPublished)}
)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  description = EXCLUDED.description,
  highlights = EXCLUDED.highlights,
  ideal_vehicles = EXCLUDED.ideal_vehicles,
  icon_name = EXCLUDED.icon_name,
  image = EXCLUDED.image,
  sort_order = EXCLUDED.sort_order,
  is_published = EXCLUDED.is_published;`);
}
lines.push('');

// 5. Gallery Photos & Videos
lines.push('-- 5. Gallery Photos & Videos (excluding brand logos & marketing posters)');
const vehiclePhotos = MEDIA_PHOTOS.filter(
  (p) => p.category !== 'brand' && p.category !== 'excluded' && p.src
);
let sortIdx = 1;
for (const p of vehiclePhotos) {
  const viewType = p.view === 'interior' ? 'interior' : 'exterior';
  lines.push(`INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  ${sqlStr(p.id)}, ${sqlStr(p.vehicleName)}, ${sqlStr(p.src)}, ${sqlStr(p.thumb)},
  'photo', ${sqlStr(p.category)}, ${sqlStr(viewType)}, ${sqlStr(p.orientation)},
  ${p.width}, ${p.height}, ${sqlStr(p.focus || '50% 60%')}, ${sqlStr(p.fit || 'cover')}, NULL, NULL, false, ${sqlBool(p.excludeFromGallery)},
  ${sqlBool(p.needsReview)}, ${sqlStr(p.reviewNote)}, ${sortIdx++}, ${sqlBool(!p.excludeFromGallery)}
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  src = EXCLUDED.src,
  thumb = EXCLUDED.thumb,
  category = EXCLUDED.category,
  view_type = EXCLUDED.view_type,
  orientation = EXCLUDED.orientation,
  width = EXCLUDED.width,
  height = EXCLUDED.height,
  focus = EXCLUDED.focus,
  fit = EXCLUDED.fit,
  exclude_from_gallery = EXCLUDED.exclude_from_gallery,
  needs_review = EXCLUDED.needs_review,
  review_note = EXCLUDED.review_note,
  sort_order = EXCLUDED.sort_order,
  is_published = EXCLUDED.is_published;`);
}

for (const vid of MEDIA_VIDEOS) {
  lines.push(`INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  ${sqlStr(vid.id)}, ${sqlStr(vid.title)}, ${sqlStr(vid.src)}, ${sqlStr(vid.poster)},
  'video', ${sqlStr(vid.category)}, 'video', ${sqlStr(vid.orientation)},
  ${vid.orientation === 'portrait' ? 480 : 1280}, ${vid.orientation === 'portrait' ? 854 : 720},
  ${sqlStr(vid.poster)}, ${vid.durationSec}, ${sqlBool(vid.clickToLoad)}, false,
  false, NULL, ${sortIdx++}, true
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  src = EXCLUDED.src,
  thumb = EXCLUDED.thumb,
  category = EXCLUDED.category,
  poster = EXCLUDED.poster,
  duration_sec = EXCLUDED.duration_sec,
  click_to_load = EXCLUDED.click_to_load,
  sort_order = EXCLUDED.sort_order;`);
}

fs.writeFileSync(path.resolve('./supabase/seed.sql'), lines.join('\n'), 'utf8');
console.log(`Generated supabase/seed.sql (${vehiclePhotos.length} photos, ${MEDIA_VIDEOS.length} videos, ${VEHICLES_SEED.length} vehicles, ${TOURS_SEED.length} tours, ${SERVICES_SEED.length} services).`);
