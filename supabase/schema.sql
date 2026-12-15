-- Shankar Travels — Supabase Schema, Indexes, RLS Policies & Storage Bucket
-- Safe to run once in the Supabase SQL Editor (idempotent guards included).

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Admin Users Table (controls admin access across DB & Storage)
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()
  );
$$;

-- Shared updated_at trigger helper
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- 2. Site Settings (single row id = 1)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id int PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  business_name text NOT NULL,
  contact_person text NOT NULL,
  phone_display text NOT NULL,
  phone_href text NOT NULL,
  whatsapp_number text NOT NULL,
  address text NOT NULL,
  city_state text NOT NULL,
  map_url text NOT NULL,
  map_embed_url text NOT NULL,
  working_hours text,
  hero_headline text NOT NULL,
  hero_subheadline text NOT NULL,
  top_bar_text text NOT NULL,
  social_facebook text,
  social_instagram text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 3. Vehicles (5 strict categories)
CREATE TABLE IF NOT EXISTS public.vehicles (
  id text PRIMARY KEY,
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  category text NOT NULL CHECK (
    category IN ('cars', 'suv-muv', 'luxury-premium', 'tempo-traveller-vans', 'buses')
  ),
  category_label text NOT NULL,
  seats text,
  ac boolean NOT NULL DEFAULT true,
  ideal_for text[] NOT NULL DEFAULT '{}',
  features text[] NOT NULL DEFAULT '{}',
  starting_price_label text NOT NULL DEFAULT 'Call for fare',
  price_on_request boolean NOT NULL DEFAULT true,
  description text NOT NULL DEFAULT '',
  primary_image text NOT NULL,
  images jsonb NOT NULL DEFAULT '[]'::jsonb,
  admin_note text,
  sort_order int NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_vehicles_category_order
  ON public.vehicles (category, is_published, sort_order);

DROP TRIGGER IF EXISTS trg_vehicles_updated_at ON public.vehicles;
CREATE TRIGGER trg_vehicles_updated_at
  BEFORE UPDATE ON public.vehicles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 4. Tours & Packages
CREATE TABLE IF NOT EXISTS public.tours (
  id text PRIMARY KEY,
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  short_title text NOT NULL,
  destination text NOT NULL,
  duration_label text NOT NULL,
  vehicle_name text NOT NULL,
  vehicle_slug text NOT NULL,
  seats_label text NOT NULL,
  base_price_inr int NOT NULL,
  price_tiers jsonb NOT NULL DEFAULT '[]'::jsonb,
  stops text[] NOT NULL DEFAULT '{}',
  inclusions text[] NOT NULL DEFAULT '{}',
  exclusions text[] NOT NULL DEFAULT '{}',
  note text,
  hero_image text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_tours_published_order
  ON public.tours (is_published, sort_order);

DROP TRIGGER IF EXISTS trg_tours_updated_at ON public.tours;
CREATE TRIGGER trg_tours_updated_at
  BEFORE UPDATE ON public.tours
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 5. Services
CREATE TABLE IF NOT EXISTS public.services (
  id text PRIMARY KEY,
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  short_description text NOT NULL,
  description text NOT NULL,
  highlights text[] NOT NULL DEFAULT '{}',
  ideal_vehicles text[] NOT NULL DEFAULT '{}',
  icon_name text NOT NULL DEFAULT 'compass',
  image text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_services_published_order
  ON public.services (is_published, sort_order);

DROP TRIGGER IF EXISTS trg_services_updated_at ON public.services;
CREATE TRIGGER trg_services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 6. Drivers
CREATE TABLE IF NOT EXISTS public.drivers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  notes text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_drivers_updated_at ON public.drivers;
CREATE TRIGGER trg_drivers_updated_at
  BEFORE UPDATE ON public.drivers
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 7. Enquiries / Bookings
CREATE TABLE IF NOT EXISTS public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code text UNIQUE NOT NULL,
  trip_type text NOT NULL,
  tour_package text,
  pickup text NOT NULL,
  destination text NOT NULL,
  travel_date text NOT NULL,
  return_date text,
  pickup_time text,
  passengers text NOT NULL,
  vehicle_preference text NOT NULL,
  name text NOT NULL,
  mobile text NOT NULL,
  notes text,
  status text NOT NULL DEFAULT 'New' CHECK (
    status IN ('New', 'Contacted', 'Quoted', 'Confirmed', 'Completed', 'Cancelled')
  ),
  quoted_fare_inr int,
  internal_notes text,
  assigned_vehicle_id text REFERENCES public.vehicles(id) ON DELETE SET NULL,
  assigned_driver_id uuid REFERENCES public.drivers(id) ON DELETE SET NULL,
  source_ip text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status_created
  ON public.enquiries (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_travel_date
  ON public.enquiries (travel_date);

DROP TRIGGER IF EXISTS trg_enquiries_updated_at ON public.enquiries;
CREATE TRIGGER trg_enquiries_updated_at
  BEFORE UPDATE ON public.enquiries
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 8. Gallery Items (Photos & Videos)
CREATE TABLE IF NOT EXISTS public.gallery_items (
  id text PRIMARY KEY,
  title text NOT NULL,
  src text NOT NULL,
  thumb text,
  media_type text NOT NULL DEFAULT 'photo' CHECK (media_type IN ('photo', 'video')),
  category text NOT NULL CHECK (
    category IN ('cars', 'suv-muv', 'luxury-premium', 'tempo-traveller-vans', 'buses')
  ),
  view_type text NOT NULL DEFAULT 'exterior' CHECK (
    view_type IN ('exterior', 'interior', 'video')
  ),
  orientation text NOT NULL DEFAULT 'landscape' CHECK (
    orientation IN ('landscape', 'portrait', 'square')
  ),
  width int NOT NULL DEFAULT 1200,
  height int NOT NULL DEFAULT 800,
  focus text NOT NULL DEFAULT '50% 60%',
  fit text NOT NULL DEFAULT 'cover' CHECK (fit IN ('cover', 'contain-blur')),
  poster text,
  duration_sec int,
  click_to_load boolean NOT NULL DEFAULT false,
  exclude_from_gallery boolean NOT NULL DEFAULT false,
  needs_review boolean NOT NULL DEFAULT false,
  review_note text,
  sort_order int NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_gallery_published_cat
  ON public.gallery_items (is_published, exclude_from_gallery, category, sort_order);

-- 9. Testimonials (hidden on public site until at least 1 is published)
CREATE TABLE IF NOT EXISTS public.testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  location text,
  trip_type text,
  rating int NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  quote text NOT NULL,
  is_published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tours ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drivers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- admin_users: admins can read own record / verify admin status
DROP POLICY IF EXISTS "admin_users_select_self" ON public.admin_users;
CREATE POLICY "admin_users_select_self" ON public.admin_users
  FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_admin());

-- site_settings: public read, admin write
DROP POLICY IF EXISTS "site_settings_public_read" ON public.site_settings;
CREATE POLICY "site_settings_public_read" ON public.site_settings
  FOR SELECT TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "site_settings_admin_all" ON public.site_settings;
CREATE POLICY "site_settings_admin_all" ON public.site_settings
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- vehicles: public read published, admin all
DROP POLICY IF EXISTS "vehicles_public_read" ON public.vehicles;
CREATE POLICY "vehicles_public_read" ON public.vehicles
  FOR SELECT TO anon, authenticated
  USING (is_published = true OR public.is_admin());

DROP POLICY IF EXISTS "vehicles_admin_all" ON public.vehicles;
CREATE POLICY "vehicles_admin_all" ON public.vehicles
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- tours: public read published, admin all
DROP POLICY IF EXISTS "tours_public_read" ON public.tours;
CREATE POLICY "tours_public_read" ON public.tours
  FOR SELECT TO anon, authenticated
  USING (is_published = true OR public.is_admin());

DROP POLICY IF EXISTS "tours_admin_all" ON public.tours;
CREATE POLICY "tours_admin_all" ON public.tours
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- services: public read published, admin all
DROP POLICY IF EXISTS "services_public_read" ON public.services;
CREATE POLICY "services_public_read" ON public.services
  FOR SELECT TO anon, authenticated
  USING (is_published = true OR public.is_admin());

DROP POLICY IF EXISTS "services_admin_all" ON public.services;
CREATE POLICY "services_admin_all" ON public.services
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- drivers: admin only
DROP POLICY IF EXISTS "drivers_admin_all" ON public.drivers;
CREATE POLICY "drivers_admin_all" ON public.drivers
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- enquiries: public INSERT only, admin full access
DROP POLICY IF EXISTS "enquiries_public_insert" ON public.enquiries;
CREATE POLICY "enquiries_public_insert" ON public.enquiries
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    status = 'New'
    AND quoted_fare_inr IS NULL
    AND internal_notes IS NULL
    AND assigned_vehicle_id IS NULL
    AND assigned_driver_id IS NULL
  );

DROP POLICY IF EXISTS "enquiries_admin_all" ON public.enquiries;
CREATE POLICY "enquiries_admin_all" ON public.enquiries
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- gallery_items: public read published & non-excluded, admin all
DROP POLICY IF EXISTS "gallery_public_read" ON public.gallery_items;
CREATE POLICY "gallery_public_read" ON public.gallery_items
  FOR SELECT TO anon, authenticated
  USING ((is_published = true AND exclude_from_gallery = false) OR public.is_admin());

DROP POLICY IF EXISTS "gallery_admin_all" ON public.gallery_items;
CREATE POLICY "gallery_admin_all" ON public.gallery_items
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- testimonials: public read published, admin all
DROP POLICY IF EXISTS "testimonials_public_read" ON public.testimonials;
CREATE POLICY "testimonials_public_read" ON public.testimonials
  FOR SELECT TO anon, authenticated
  USING (is_published = true OR public.is_admin());

DROP POLICY IF EXISTS "testimonials_admin_all" ON public.testimonials;
CREATE POLICY "testimonials_admin_all" ON public.testimonials
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ============================================================
-- STORAGE BUCKET FOR FLEET & GALLERY MEDIA
-- ============================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'media',
  'media',
  true,
  52428800,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'video/mp4']
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "media_public_read" ON storage.objects;
CREATE POLICY "media_public_read" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'media');

DROP POLICY IF EXISTS "media_admin_insert" ON storage.objects;
CREATE POLICY "media_admin_insert" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'media' AND public.is_admin());

DROP POLICY IF EXISTS "media_admin_update" ON storage.objects;
CREATE POLICY "media_admin_update" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'media' AND public.is_admin())
  WITH CHECK (bucket_id = 'media' AND public.is_admin());

DROP POLICY IF EXISTS "media_admin_delete" ON storage.objects;
CREATE POLICY "media_admin_delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'media' AND public.is_admin());
