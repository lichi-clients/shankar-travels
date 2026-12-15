-- Migration 001: Safe incremental update from schema/seed v1 (7a78f18) to v2 (77d8594)
-- Applies ONLY schema/data updates non-destructively onto an existing database.
-- Safe to run in Supabase SQL Editor; no tables, columns, or existing rows are dropped or deleted.

BEGIN;

-- 1. Add focus and fit columns to public.gallery_items (exact defaults & CHECK constraint from schema.sql)
ALTER TABLE public.gallery_items
  ADD COLUMN IF NOT EXISTS focus text NOT NULL DEFAULT '50% 60%',
  ADD COLUMN IF NOT EXISTS fit text NOT NULL DEFAULT 'cover' CHECK (fit IN ('cover', 'contain-blur'));

-- 2. Backfill focus & fit on seeded gallery_items rows (leaves titles, visibility, and admin uploads untouched)
UPDATE public.gallery_items
SET focus = '50% 55%', fit = 'cover'
WHERE id IN (
  'wa0033', 'wa0038', 'wa0040', 'wa0041', 'wa0042',
  'wa0110', 'wa0125', 'wa0128', 'wa0138', 'wa0141', 'wa0167'
);

UPDATE public.gallery_items
SET focus = '50% 58%', fit = 'cover'
WHERE id IN ('wa0067', 'wa0070', 'wa0163', 'wa0165', 'wa0166');

UPDATE public.gallery_items
SET focus = '50% 62%', fit = 'cover'
WHERE id = 'wa0099';

UPDATE public.gallery_items
SET focus = '50% 65%', fit = 'cover'
WHERE id = 'wa0078';

UPDATE public.gallery_items
SET focus = '50% 60%', fit = 'contain-blur'
WHERE id IN (
  'wa0034', 'wa0036', 'wa0037', 'wa0039', 'wa0044', 'wa0046', 'wa0050', 'wa0051',
  'wa0053', 'wa0055', 'wa0056', 'wa0057', 'wa0058', 'wa0061', 'wa0063', 'wa0064',
  'wa0065', 'wa0072', 'wa0073', 'wa0074', 'wa0075', 'wa0076', 'wa0077', 'wa0079',
  'wa0080', 'wa0081', 'wa0083', 'wa0084', 'wa0085', 'wa0086', 'wa0087', 'wa0088',
  'wa0089', 'wa0090', 'wa0093', 'wa0094', 'wa0095', 'wa0096', 'wa0100', 'wa0101',
  'wa0103', 'wa0104', 'wa0106', 'wa0107', 'wa0108', 'wa0117', 'wa0119', 'wa0120',
  'wa0121', 'wa0123', 'wa0130', 'wa0131', 'wa0143', 'wa0152', 'wa0162'
);

UPDATE public.gallery_items
SET focus = '50% 55%', fit = 'contain-blur'
WHERE id IN (
  'wa0035', 'wa0043', 'wa0045', 'wa0049', 'wa0111', 'wa0112', 'wa0113', 'wa0114',
  'wa0133', 'wa0134', 'wa0135', 'wa0137', 'wa0139', 'wa0140', 'wa0142', 'wa0144',
  'wa0145', 'wa0146', 'wa0147', 'wa0148', 'wa0149', 'wa0151'
);

UPDATE public.gallery_items
SET focus = '50% 72%', fit = 'contain-blur'
WHERE id IN ('wa0052', 'wa0054', 'wa0082', 'wa0124', 'wa0127');

UPDATE public.gallery_items
SET focus = '50% 78%', fit = 'contain-blur'
WHERE id IN ('wa0091', 'wa0092', 'wa0109', 'wa0115');

-- 3. Safely upgrade vehicle & tour hero images ONLY if they still use the original v1 seed paths
--    (Any records already customized via /admin are left untouched.)
UPDATE public.vehicles
SET
  primary_image = '/media/photos/innova-white-angle-03.webp',
  images = '[{"src":"/media/photos/innova-white-angle-03.webp","alt":"Toyota Innova white exterior","view":"exterior"},{"src":"/media/photos/innova-crysta-white-front-01.webp","alt":"Toyota Innova Crysta front view","view":"exterior"},{"src":"/media/photos/innova-crysta-white-rear-02.webp","alt":"Toyota Innova Crysta rear view","view":"exterior"}]'::jsonb
WHERE id = 'veh-innova-crysta'
  AND primary_image = '/media/photos/innova-crysta-white-front-01.webp';

UPDATE public.vehicles
SET
  primary_image = '/media/photos/thar-black-front-angle-08.webp',
  images = '[{"src":"/media/photos/thar-black-front-angle-08.webp","alt":"Mahindra Thar parked front angle","view":"exterior"},{"src":"/media/photos/thar-black-side-05.webp","alt":"Mahindra Thar side profile","view":"exterior"},{"src":"/media/photos/thar-black-rear-angle-07.webp","alt":"Mahindra Thar rear angle","view":"exterior"},{"src":"/media/photos/thar-black-front-01.webp","alt":"Mahindra Thar black front view","view":"exterior"},{"src":"/media/photos/thar-black-angle-02.webp","alt":"Mahindra Thar front angle","view":"exterior"}]'::jsonb
WHERE id = 'veh-thar'
  AND primary_image = '/media/photos/thar-black-front-01.webp';

UPDATE public.tours
SET hero_image = '/media/photos/ertiga-white-side-03.webp'
WHERE id = 'tour-vizag-local-ertiga'
  AND hero_image = '/media/photos/ertiga-white-trees-10.webp';

UPDATE public.tours
SET hero_image = '/media/photos/ertiga-white-trees-10.webp'
WHERE id = 'tour-araku-1day-ertiga'
  AND hero_image = '/media/photos/ertiga-white-palms-11.webp';

UPDATE public.tours
SET hero_image = '/media/photos/ertiga-silver-angle-08.webp'
WHERE id = 'tour-araku-2day-ertiga'
  AND hero_image = '/media/photos/ertiga-white-road-12.webp';

COMMIT;
