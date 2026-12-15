-- Shankar Travels — Seed Data (Generated from verified source data & media manifest)
-- Safe to run once (or re-run) in Supabase SQL Editor after schema.sql.

-- 1. Site Settings
INSERT INTO public.site_settings (
  id, business_name, contact_person, phone_display, phone_href, whatsapp_number,
  address, city_state, map_url, map_embed_url, working_hours,
  hero_headline, hero_subheadline, top_bar_text, social_facebook, social_instagram
) VALUES (
  1, 'Shankar Travels', 'Shankar', '+91 63036 17751', 'tel:+916303617751', '916303617751',
  '1-56/34/A, Pothinamallayya Palem, Madhurawada, Madhuravada, Andhra Pradesh 530041', 'Madhurawada, Visakhapatnam (Vizag), Andhra Pradesh', 'https://www.google.com/maps/place/Shankar+Travels/@17.7983988,83.3588524,17z/data=!3m1!4b1!4m6!3m5!1s0x3a395b004cb84dc1:0x1f1f0d4f45919928!8m2!3d17.7983988!4d83.3588524!16s%2Fg%2F11x1qm2nnb?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D', 'https://maps.google.com/maps?q=17.7983988,83.3588524&z=16&output=embed', NULL,
  'Reliable Cabs, Tempo Travellers & Buses from Madhurawada, Vizag', 'Book local Visakhapatnam sightseeing, Araku Valley tour packages, airport transfers, outstation trips and group coaches with direct call & WhatsApp confirmation.', 'Madhurawada, Visakhapatnam • Vizag Local Packages from ₹2,400 • Instant Call & WhatsApp Quotes', NULL, NULL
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
  top_bar_text = EXCLUDED.top_bar_text;

-- 2. Vehicles (5 categories, 19 vehicles)
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-ertiga', 'maruti-suzuki-ertiga', 'Maruti Suzuki Ertiga (New 2026 Model)', 'cars', 'Cars',
  '6+1 Seater', true, ARRAY['Family Sightseeing', 'Araku Valley Tours', 'Airport Transfers']::text[], ARRAY['AC Cabin', '6+1 Seating', 'Tan Leather Interiors', 'Roof Carrier Option']::text[],
  'From ₹3,200 (Local) • ₹8,500 (Araku)', false, 'Our new 2026 6+1 seater Maruti Suzuki Ertiga with clean tan leather seating is ideal for families exploring Visakhapatnam beaches, Kailasagiri and Araku Valley.',
  '/media/photos/ertiga-white-trees-10.webp', '[{"src":"/media/photos/ertiga-white-trees-10.webp","alt":"Maruti Suzuki Ertiga white exterior","view":"exterior"},{"src":"/media/photos/ertiga-white-angle-01.webp","alt":"Maruti Suzuki Ertiga front three-quarter view","view":"exterior"},{"src":"/media/photos/ertiga-silver-angle-08.webp","alt":"Maruti Suzuki Ertiga silver exterior","view":"exterior"},{"src":"/media/photos/ertiga-white-rear-05.webp","alt":"Maruti Suzuki Ertiga rear view","view":"exterior"},{"src":"/media/photos/ertiga-leather-interior-01.webp","alt":"Ertiga tan leather second-row seats","view":"interior"},{"src":"/media/photos/ertiga-leather-interior-03.webp","alt":"Ertiga quilted leather front cabin","view":"interior"},{"src":"/media/photos/ertiga-leather-interior-05.webp","alt":"Ertiga foldable third-row seating","view":"interior"}]'::jsonb, NULL,
  1, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-dzire', 'maruti-suzuki-dzire', 'Maruti Suzuki Dzire (New)', 'cars', 'Cars',
  '4+1 Seater', true, ARRAY['Vizag Local Sightseeing', '1-Day Araku Trip', 'Airport & Railway Pickups']::text[], ARRAY['AC Sedan', '4+1 Seating', 'Comfortable Boot Space']::text[],
  'From ₹2,400 (Local) • ₹6,500 (Araku)', false, 'Practical and comfortable 4+1 seater sedan for couples, solo travellers and small families across Visakhapatnam, Madhurawada and Araku Valley.',
  '/media/photos/dzire-silver-coastal-01.webp', '[{"src":"/media/photos/dzire-silver-coastal-01.webp","alt":"Maruti Suzuki Dzire along coastal road","view":"exterior"},{"src":"/media/photos/dzire-silver-coastal-02.webp","alt":"Maruti Suzuki Dzire front coastal view","view":"exterior"},{"src":"/media/photos/dzire-grey-front.webp","alt":"Maruti Suzuki Dzire grey exterior","view":"exterior"}]'::jsonb, NULL,
  2, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-amaze', 'honda-amaze', 'Honda Amaze', 'cars', 'Cars',
  NULL, true, ARRAY['City Rides', 'Airport Transfers', 'Business Trips']::text[], ARRAY['AC Sedan', 'Spacious Rear Legroom', 'Smooth Highway Ride']::text[],
  'Call for fare', true, 'Clean white Honda Amaze sedan available for Visakhapatnam city rides, airport pickups and outstation travel on request.',
  '/media/photos/amaze-white-side-01.webp', '[{"src":"/media/photos/amaze-white-side-01.webp","alt":"Honda Amaze side exterior","view":"exterior"},{"src":"/media/photos/amaze-white-front-02.webp","alt":"Honda Amaze front grille view","view":"exterior"},{"src":"/media/photos/amaze-white-profile-03.webp","alt":"Honda Amaze full profile","view":"exterior"}]'::jsonb, NULL,
  3, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-baleno', 'maruti-suzuki-baleno', 'Maruti Suzuki Baleno', 'cars', 'Cars',
  NULL, true, ARRAY['City Travel', 'Short Outstation', 'Airport Drops']::text[], ARRAY['AC Hatchback', 'Easy City Manoeuvring']::text[],
  'Call for fare', true, 'Refined Maruti Suzuki Baleno suited for point-to-point Visakhapatnam city travel and railway or airport transfers.',
  '/media/photos/baleno-blue-side-01.webp', '[{"src":"/media/photos/baleno-blue-side-01.webp","alt":"Maruti Suzuki Baleno blue side view","view":"exterior"},{"src":"/media/photos/baleno-blue-front-03.webp","alt":"Maruti Suzuki Baleno front view","view":"exterior"},{"src":"/media/photos/baleno-blue-rear-02.webp","alt":"Maruti Suzuki Baleno rear view","view":"exterior"}]'::jsonb, NULL,
  4, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-innova-crysta', 'toyota-innova-crysta', 'Toyota Innova Crysta', 'suv-muv', 'SUV / MUV',
  NULL, true, ARRAY['Outstation Trips', 'Araku & Lambasingi', 'Corporate Guests']::text[], ARRAY['Dual-Zone AC', 'Captain/Bench Comfort', 'Highway Cruiser']::text[],
  'Call for fare', true, 'Spacious Toyota Innova and Innova Crysta MUVs built for long highway drives, Eastern Ghats hill climbs and executive airport pickups.',
  '/media/photos/innova-white-angle-03.webp', '[{"src":"/media/photos/innova-white-angle-03.webp","alt":"Toyota Innova white exterior","view":"exterior"},{"src":"/media/photos/innova-crysta-white-front-01.webp","alt":"Toyota Innova Crysta front view","view":"exterior"},{"src":"/media/photos/innova-crysta-white-rear-02.webp","alt":"Toyota Innova Crysta rear view","view":"exterior"}]'::jsonb, NULL,
  5, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-kia-carens', 'kia-carens', 'Kia Carens', 'suv-muv', 'SUV / MUV',
  NULL, true, ARRAY['Family Trips', 'Araku Tours', 'Outstation Travel']::text[], ARRAY['AC Cabin', 'Three-Row MUV', 'Modern Styling']::text[],
  'Call for fare', true, 'Comfortable three-row Kia Carens MUV available for family trips across Visakhapatnam and outstation routes.',
  '/media/photos/kia-carens-grey-front-01.webp', '[{"src":"/media/photos/kia-carens-grey-front-01.webp","alt":"Kia Carens front view","view":"exterior"},{"src":"/media/photos/kia-carens-grey-side-03.webp","alt":"Kia Carens side profile","view":"exterior"},{"src":"/media/photos/kia-carens-grey-rear-02.webp","alt":"Kia Carens rear three-quarter","view":"exterior"}]'::jsonb, NULL,
  6, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-xuv700', 'mahindra-xuv700', 'Mahindra XUV700', 'suv-muv', 'SUV / MUV',
  NULL, true, ARRAY['Highway Travel', 'Hill Drives', 'VIP Family Trips']::text[], ARRAY['AC SUV', 'Strong Highway Performance', 'Spacious Cabin']::text[],
  'Call for fare', true, 'Mahindra XUV700 SUV offering refined highway comfort for family outstation journeys and Araku Valley hill drives.',
  '/media/photos/xuv700-navy-rain-01.webp', '[{"src":"/media/photos/xuv700-navy-rain-01.webp","alt":"Mahindra XUV700 rear angle in rain","view":"exterior"},{"src":"/media/photos/xuv700-navy-showroom-02.webp","alt":"Mahindra XUV700 front view","view":"exterior"}]'::jsonb, NULL,
  7, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-scorpio-n', 'mahindra-scorpio-n', 'Mahindra Scorpio-N', 'suv-muv', 'SUV / MUV',
  NULL, true, ARRAY['Ghat Roads', 'Outstation SUV Trips', 'Group Travel']::text[], ARRAY['AC SUV', 'High Ground Clearance', 'Hill-Ready']::text[],
  'Call for fare', true, 'Rugged white Mahindra Scorpio-N well suited for Eastern Ghats climbs, Araku tours and outstation highways.',
  '/media/photos/scorpio-n-white-hills-01.webp', '[{"src":"/media/photos/scorpio-n-white-hills-01.webp","alt":"Mahindra Scorpio-N on hill road","view":"exterior"}]'::jsonb, NULL,
  8, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-creta', 'hyundai-creta', 'Hyundai Creta', 'suv-muv', 'SUV / MUV',
  NULL, true, ARRAY['City & Coastal Drives', 'Weekend Trips', 'Executive Travel']::text[], ARRAY['AC SUV', 'Comfortable Suspension', 'Elevated Seating']::text[],
  'Call for fare', true, 'Popular white Hyundai Creta compact SUV for Visakhapatnam sightseeing, business visits and weekend getaways.',
  '/media/photos/creta-white-angle-02.webp', '[{"src":"/media/photos/creta-white-angle-02.webp","alt":"Hyundai Creta front three-quarter","view":"exterior"},{"src":"/media/photos/creta-white-front-01.webp","alt":"Hyundai Creta front view","view":"exterior"}]'::jsonb, NULL,
  9, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-brezza', 'maruti-suzuki-brezza', 'Maruti Suzuki Brezza', 'suv-muv', 'SUV / MUV',
  NULL, true, ARRAY['City Tours', 'Coastal Drives', 'Small Family Outstation']::text[], ARRAY['AC Compact SUV', 'High Ground Clearance']::text[],
  'Call for fare', true, 'White Maruti Suzuki Brezza compact SUV ideal for city commutes, beaches and comfortable regional trips.',
  '/media/photos/brezza-white-angle-03.webp', '[{"src":"/media/photos/brezza-white-angle-03.webp","alt":"Maruti Suzuki Brezza exterior angle","view":"exterior"},{"src":"/media/photos/brezza-white-front-02.webp","alt":"Maruti Suzuki Brezza front view","view":"exterior"},{"src":"/media/photos/brezza-white-side-01.webp","alt":"Maruti Suzuki Brezza side view","view":"exterior"},{"src":"/media/photos/brezza-white-rear-04.webp","alt":"Maruti Suzuki Brezza rear angle","view":"exterior"}]'::jsonb, NULL,
  10, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-grand-vitara', 'midsize-suv-silver', 'Midsize SUV', 'suv-muv', 'SUV / MUV',
  NULL, true, ARRAY['Executive Travel', 'City & Highway', 'Family Trips']::text[], ARRAY['AC SUV', 'Refined Cabin', 'Smooth Ride']::text[],
  'Call for fare', true, 'Silver 5-seater midsize SUV available for comfortable Visakhapatnam local and outstation journeys.',
  '/media/photos/grand-vitara-silver-angle-01.webp', '[{"src":"/media/photos/grand-vitara-silver-angle-01.webp","alt":"Midsize SUV front angle","view":"exterior"},{"src":"/media/photos/grand-vitara-silver-front-03.webp","alt":"Midsize SUV front view","view":"exterior"},{"src":"/media/photos/grand-vitara-silver-rear-02.webp","alt":"Midsize SUV rear view","view":"exterior"}]'::jsonb, 'Internal guess: Maruti Suzuki Grand Vitara (awaiting owner confirmation)',
  11, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-fronx', 'compact-crossover-suv', 'Compact Crossover SUV', 'suv-muv', 'SUV / MUV',
  NULL, true, ARRAY['City Sightseeing', 'Airport Pickups', 'Couple & Small Family']::text[], ARRAY['AC Crossover SUV', 'Nimble City Handling']::text[],
  'Call for fare', true, 'White compact crossover SUV for city travel, airport transfers and short coastal trips around Visakhapatnam.',
  '/media/photos/fronx-white-angle-01.webp', '[{"src":"/media/photos/fronx-white-angle-01.webp","alt":"Compact Crossover SUV front angle","view":"exterior"},{"src":"/media/photos/fronx-white-showroom-02.webp","alt":"Compact Crossover SUV front","view":"exterior"},{"src":"/media/photos/fronx-white-front-03.webp","alt":"Compact Crossover SUV exterior","view":"exterior"}]'::jsonb, 'Internal guess: Maruti Suzuki Fronx (awaiting owner confirmation)',
  12, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-fortuner', 'toyota-fortuner', 'Toyota Fortuner & Legender', 'luxury-premium', 'Luxury & Premium',
  NULL, true, ARRAY['Weddings & VIP Events', 'Executive Travel', 'Premium Hill Trips']::text[], ARRAY['AC Premium SUV', 'Commanding Presence', 'Chauffeur Driven']::text[],
  'Call for fare', true, 'White Toyota Fortuner and Fortuner Legender available for VIP delegations, weddings, special occasions and premium highway travel.',
  '/media/photos/fortuner-white-hills-01.webp', '[{"src":"/media/photos/fortuner-white-hills-01.webp","alt":"Toyota Fortuner in misty hills","view":"exterior"},{"src":"/media/photos/fortuner-legender-white-02.webp","alt":"Toyota Fortuner Legender exterior","view":"exterior"}]'::jsonb, NULL,
  13, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-bmw', 'bmw-luxury-suv', 'BMW X5 / X7', 'luxury-premium', 'Luxury & Premium',
  NULL, true, ARRAY['Bridal Entry', 'VIP Guests', 'Corporate Hospitality']::text[], ARRAY['Luxury AC SUV', 'Event & Wedding Ready', 'Chauffeur Service']::text[],
  'Call for fare', true, 'White BMW X5 and X7 luxury SUVs available for Visakhapatnam weddings, VIP airport receptions and executive events.',
  '/media/photos/bmw-x5-white-front-01.webp', '[{"src":"/media/photos/bmw-x5-white-front-01.webp","alt":"BMW X5 white front view","view":"exterior"},{"src":"/media/photos/bmw-x7-white-front-02.webp","alt":"BMW X7 white front view","view":"exterior"}]'::jsonb, NULL,
  14, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-audi', 'audi-luxury-sedan', 'Audi Luxury Sedan', 'luxury-premium', 'Luxury & Premium',
  NULL, true, ARRAY['Weddings', 'Special Occasions', 'VIP Transfers']::text[], ARRAY['Luxury AC Sedan', 'Executive Rear Cabin', 'Event Decor Compatible']::text[],
  'Call for fare', true, 'Classic white Audi luxury sedan for weddings, VIP transfers and celebratory events in and around Visakhapatnam.',
  '/media/photos/audi-white-angle-02.webp', '[{"src":"/media/photos/audi-white-angle-02.webp","alt":"Audi white luxury sedan side angle","view":"exterior"},{"src":"/media/photos/audi-white-front-01.webp","alt":"Audi white sedan front view","view":"exterior"}]'::jsonb, NULL,
  15, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-thar', 'mahindra-thar', 'Mahindra Thar', 'luxury-premium', 'Luxury & Premium',
  NULL, true, ARRAY['Weddings & Photoshoots', 'Leisure Drives', 'Hill Explorations']::text[], ARRAY['AC Cabin', 'Bold Black Stance', 'Lifestyle SUV']::text[],
  'Call for fare', true, 'Black Mahindra Thar SUV for special occasions, wedding entries, coastal drives and leisure trips.',
  '/media/photos/thar-black-front-angle-08.webp', '[{"src":"/media/photos/thar-black-front-angle-08.webp","alt":"Mahindra Thar parked front angle","view":"exterior"},{"src":"/media/photos/thar-black-side-05.webp","alt":"Mahindra Thar side profile","view":"exterior"},{"src":"/media/photos/thar-black-rear-angle-07.webp","alt":"Mahindra Thar rear angle","view":"exterior"},{"src":"/media/photos/thar-black-front-01.webp","alt":"Mahindra Thar black front view","view":"exterior"},{"src":"/media/photos/thar-black-angle-02.webp","alt":"Mahindra Thar front angle","view":"exterior"}]'::jsonb, NULL,
  16, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-tempo-traveller', 'force-tempo-traveller', 'Force Tempo Traveller', 'tempo-traveller-vans', 'Tempo Traveller & Vans',
  NULL, true, ARRAY['Group Araku Tours', 'Family Weddings', 'Pilgrimage & Outstation']::text[], ARRAY['Pushback Seats', 'AC & Ambient Lighting', 'Curtained Windows', 'Spacious Aisle']::text[],
  'Call for fare', true, 'Well-maintained Force Tempo Travellers with pushback seats, curtains, ambient cabin lighting and music system for group sightseeing and outstation travel.',
  '/media/photos/tempo-traveller-red-shankar-04.webp', '[{"src":"/media/photos/tempo-traveller-red-shankar-04.webp","alt":"Shankar Travels Force Tempo Traveller exterior","view":"exterior"},{"src":"/media/photos/tempo-traveller-front-shankar-05.webp","alt":"Force Tempo Traveller front view","view":"exterior"},{"src":"/media/photos/tempo-traveller-highway-03.webp","alt":"Force Tempo Traveller on highway","view":"exterior"},{"src":"/media/photos/tempo-traveller-interior-05.webp","alt":"Tempo Traveller dual-tone pushback seats","view":"interior"},{"src":"/media/photos/tempo-traveller-interior-luxury-10.webp","alt":"Tempo Traveller luxury recliner cabin","view":"interior"},{"src":"/media/photos/tempo-traveller-interior-ambient-09.webp","alt":"Tempo Traveller ambient lighting interior","view":"interior"}]'::jsonb, NULL,
  17, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-urbania', 'force-urbania', 'Force Urbania Van', 'tempo-traveller-vans', 'Tempo Traveller & Vans',
  NULL, true, ARRAY['Corporate Teams', 'VIP Group Travel', 'Airport Group Transfers']::text[], ARRAY['Modern Van Platform', 'Roof AC', 'Wide Windows']::text[],
  'Call for fare', true, 'Sleek grey Force Urbania luxury van designed for smooth, quiet group transfers, corporate travel and family tours from Visakhapatnam.',
  '/media/photos/urbania-grey-side-01.webp', '[{"src":"/media/photos/urbania-grey-side-01.webp","alt":"Force Urbania grey side profile","view":"exterior"},{"src":"/media/photos/urbania-grey-front-02.webp","alt":"Force Urbania front view","view":"exterior"},{"src":"/media/photos/urbania-grey-profile-03.webp","alt":"Force Urbania full side view","view":"exterior"}]'::jsonb, NULL,
  18, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.vehicles (
  id, slug, name, category, category_label, seats, ac, ideal_for, features,
  starting_price_label, price_on_request, description, primary_image, images,
  admin_note, sort_order, is_published
) VALUES (
  'veh-tourist-bus', 'ac-tourist-coach-bus', 'AC Tourist Coach Bus', 'buses', 'Buses',
  NULL, true, ARRAY['Wedding Guests', 'College & Corporate Tours', 'Large Family Pilgrimages']::text[], ARRAY['2x2 Recliner Seating', 'AC Cabin', 'Ambient LED Ceiling', 'Luggage Compartment']::text[],
  'Call for fare', true, 'Full-size AC tourist coaches with comfortable 2x2 reclining seats, reading lights, curtains and ambient LED lighting for weddings, school/college excursions and group tours.',
  '/media/photos/bus-blue-night-side-02.webp', '[{"src":"/media/photos/bus-blue-night-side-02.webp","alt":"Shankar Travels AC coach bus side view","view":"exterior"},{"src":"/media/photos/bus-white-side-05.webp","alt":"Shankar Travels white tourist bus","view":"exterior"},{"src":"/media/photos/bus-white-gold-stripe-12.webp","alt":"Tourist bus exterior profile","view":"exterior"},{"src":"/media/photos/bus-white-front-01.webp","alt":"Shankar Travels bus front view","view":"exterior"},{"src":"/media/photos/bus-interior-tan-recliners-12.webp","alt":"Tourist bus tan leather recliner seats","view":"interior"},{"src":"/media/photos/bus-interior-black-recliners-09.webp","alt":"Tourist bus black seats with LED lighting","view":"interior"},{"src":"/media/photos/bus-interior-white-seats-04.webp","alt":"Tourist bus clean white covered seats","view":"interior"}]'::jsonb, NULL,
  19, true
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
  is_published = EXCLUDED.is_published;

-- 3. Tours & Packages (5 verified packages)
INSERT INTO public.tours (
  id, slug, title, short_title, destination, duration_label, vehicle_name, vehicle_slug,
  seats_label, base_price_inr, price_tiers, stops, inclusions, exclusions, note,
  hero_image, sort_order, is_published
) VALUES (
  'tour-vizag-local-dzire', 'vizag-local-sightseeing-dzire', 'Vizag Local Sightseeing — Dzire (4+1 Seater)', 'Vizag Local — Dzire (4+1)', 'Vizag Local',
  '8 / 10 / 12 Hours', 'Maruti Suzuki Dzire (New)', 'maruti-suzuki-dzire', '4+1 Seater',
  2400, '[{"label":"8 Hours / 80 Km","hoursKm":"8 hrs • 80 km limit","priceInr":2400},{"label":"10 Hours / 100 Km","hoursKm":"10 hrs • 100 km limit","priceInr":3000},{"label":"12 Hours / 120 Km","hoursKm":"12 hrs • 120 km limit","priceInr":3600}]'::jsonb, ARRAY['Customisable across Visakhapatnam sightseeing points', 'Pickup from Madhurawada or anywhere in Vizag']::text[], ARRAY['AC 4+1 Seater New Dzire cab', 'Fuel & driver allowance for chosen slab']::text[],
  ARRAY['Toll charges', 'Parking fees', 'Driver food extra']::text[], NULL, '/media/photos/dzire-silver-coastal-01.webp', 1, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.tours (
  id, slug, title, short_title, destination, duration_label, vehicle_name, vehicle_slug,
  seats_label, base_price_inr, price_tiers, stops, inclusions, exclusions, note,
  hero_image, sort_order, is_published
) VALUES (
  'tour-vizag-local-ertiga', 'vizag-local-sightseeing-ertiga', 'Vizag Local Sightseeing — Ertiga (6+1 Seater, 2026)', 'Vizag Local — Ertiga (6+1)', 'Vizag Local',
  '8 / 10 / 12 Hours', 'Maruti Suzuki Ertiga (New 2026 Model)', 'maruti-suzuki-ertiga', '6+1 Seater',
  3200, '[{"label":"8 Hours / 80 Km","hoursKm":"8 hrs • 80 km limit","priceInr":3200},{"label":"10 Hours / 100 Km","hoursKm":"10 hrs • 100 km limit","priceInr":3500},{"label":"12 Hours / 120 Km","hoursKm":"12 hrs • 120 km limit","priceInr":4200}]'::jsonb, ARRAY['Customisable across Visakhapatnam sightseeing points', 'Pickup from Madhurawada or anywhere in Vizag']::text[], ARRAY['AC 6+1 Seater New 2026 Ertiga', 'Fuel & driver allowance for chosen slab']::text[],
  ARRAY['Toll charges', 'Parking fees', 'Driver food extra']::text[], NULL, '/media/photos/ertiga-white-side-03.webp', 2, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.tours (
  id, slug, title, short_title, destination, duration_label, vehicle_name, vehicle_slug,
  seats_label, base_price_inr, price_tiers, stops, inclusions, exclusions, note,
  hero_image, sort_order, is_published
) VALUES (
  'tour-araku-1day-dzire', 'araku-valley-1-day-dzire', 'Araku Valley 1-Day Tour Package — Dzire (4+1 Seater)', 'Araku 1-Day — Dzire (4+1)', 'Araku Valley',
  '1 Day Trip', 'Maruti Suzuki Dzire (New)', 'maruti-suzuki-dzire', '4+1 Seater',
  6500, '[{"label":"1 Day Araku Package","hoursKm":"14 sightseeing spots","priceInr":6500}]'::jsonb, ARRAY['Dumuku View Point', 'Katika Water Falls', 'Borra Caves', 'Anantagiri Coffee Plantations', 'Galikonda View Point', 'Wooden Bridge', 'Sunkarametta Coffee Plantations', 'Strawberry Gardens', 'Coffee Museum', 'Tribal Museum Araku', 'Araku Chocolate Factory', 'Padmapuram Gardens', 'Araku Pinery', 'Chaparai Water Cascade']::text[], ARRAY['AC 4+1 Seater Dzire', 'Toll charges included', 'Parking fees included']::text[],
  ARRAY['Driver food extra', 'Entry tickets & meals']::text[], NULL, '/media/photos/dzire-silver-coastal-02.webp', 3, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.tours (
  id, slug, title, short_title, destination, duration_label, vehicle_name, vehicle_slug,
  seats_label, base_price_inr, price_tiers, stops, inclusions, exclusions, note,
  hero_image, sort_order, is_published
) VALUES (
  'tour-araku-1day-ertiga', 'araku-valley-1-day-ertiga', 'Araku Valley 1-Day Tour Package — Ertiga (6+1 Seater)', 'Araku 1-Day — Ertiga (6+1)', 'Araku Valley',
  '1 Day Trip', 'Maruti Suzuki Ertiga (New 2026 Model)', 'maruti-suzuki-ertiga', '6+1 Seater',
  8500, '[{"label":"1 Day Araku Package","hoursKm":"14 sightseeing spots","priceInr":8500}]'::jsonb, ARRAY['Dumuku View Point', 'Katika Water Falls', 'Borra Caves', 'Anantagiri Coffee Plantations', 'Galikonda View Point', 'Wooden Bridge', 'Sunkarametta Coffee Plantations', 'Strawberry Gardens', 'Coffee Museum', 'Tribal Museum Araku', 'Araku Chocolate Factory', 'Padmapuram Gardens', 'Araku Pinery', 'Chaparai Water Cascade']::text[], ARRAY['AC 6+1 Seater Ertiga', 'Toll charges included', 'Parking fees included']::text[],
  ARRAY['Driver food extra', 'Entry tickets & meals']::text[], NULL, '/media/photos/ertiga-white-trees-10.webp', 4, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.tours (
  id, slug, title, short_title, destination, duration_label, vehicle_name, vehicle_slug,
  seats_label, base_price_inr, price_tiers, stops, inclusions, exclusions, note,
  hero_image, sort_order, is_published
) VALUES (
  'tour-araku-2day-ertiga', 'araku-valley-2-days-1-night-ertiga', 'Araku Valley 2 Days / 1 Night Package — Ertiga (6+1 Seater)', 'Araku 2D/1N — Ertiga (6+1)', 'Araku Valley',
  '2 Days / 1 Night', 'Maruti Suzuki Ertiga (New 2026 Model)', 'maruti-suzuki-ertiga', '6+1 Seater',
  10500, '[{"label":"2 Days / 1 Night Package","hoursKm":"15 sightseeing spots + 1 night included","priceInr":10500}]'::jsonb, ARRAY['Dumuku View Point', 'Katika Water Falls', 'Borra Caves', 'Anantagiri Coffee Plantations', 'Galikonda View Point', 'Wooden Bridge', 'Sunkarametta Coffee Plantations', 'Strawberry Gardens', 'Coffee Museum', 'Tribal Museum Araku', 'Araku Chocolate Factory', 'Padmapuram Gardens', 'Araku Pinery', 'Chaparai Water Cascade', 'Madagada View Point']::text[], ARRAY['AC 6+1 Seater Ertiga', '1 night included', 'Toll charges included', 'Parking fees included']::text[],
  ARRAY['Driver food extra', 'Entry tickets & meals']::text[], 'Includes Stop #15 Madagada View Point. Confirm exact night halt/stay details on call or WhatsApp.', '/media/photos/ertiga-silver-angle-08.webp', 5, true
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
  is_published = EXCLUDED.is_published;

-- 4. Services (6 services)
INSERT INTO public.services (
  id, slug, title, short_description, description, highlights, ideal_vehicles,
  icon_name, image, sort_order, is_published
) VALUES (
  'srv-local', 'local-sightseeing', 'Vizag Local Sightseeing', 'Flexible 8, 10 and 12-hour cab packages from Madhurawada covering beaches, viewpoints, temples and city spots.',
  'Explore Visakhapatnam at your own pace with transparent 8-hour/80 km, 10-hour/100 km and 12-hour/120 km packages in a Dzire (4+1) or new 2026 Ertiga (6+1). Ideal for RK Beach, Kailasagiri, Rushikonda, Simhachalam and city errands.', ARRAY['Clear 8h / 10h / 12h hourly & km slabs', 'Doorstep pickup in Madhurawada & across Vizag', '4+1 Dzire from ₹2,400 and 6+1 Ertiga from ₹3,200']::text[], ARRAY['Maruti Suzuki Dzire', 'Maruti Suzuki Ertiga', 'Hyundai Creta']::text[],
  'compass', '/media/photos/dzire-silver-coastal-01.webp', 1, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.services (
  id, slug, title, short_description, description, highlights, ideal_vehicles,
  icon_name, image, sort_order, is_published
) VALUES (
  'srv-araku', 'araku-valley-tours', 'Araku Valley Tours', '1-Day and 2-Day/1-Night Araku Valley packages covering Borra Caves, waterfalls, coffee estates and viewpoints.',
  'Travel from Visakhapatnam through the scenic Eastern Ghats to Araku Valley with toll and parking included. Choose a 1-day trip (14 spots) in a Dzire or Ertiga, or our 2-day / 1-night Ertiga package adding Madagada View Point.', ARRAY['14 sightseeing points on 1-Day trips; 15 points on 2D/1N', 'Toll and parking included in all Araku packages', 'Dzire, Ertiga, SUVs & Tempo Travellers available']::text[], ARRAY['Maruti Suzuki Ertiga', 'Maruti Suzuki Dzire', 'Force Tempo Traveller']::text[],
  'mountain', '/media/photos/scorpio-n-white-hills-01.webp', 2, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.services (
  id, slug, title, short_description, description, highlights, ideal_vehicles,
  icon_name, image, sort_order, is_published
) VALUES (
  'srv-outstation', 'outstation-trips', 'Outstation Trips', 'One-way and round-trip cabs, SUVs, tempo travellers and coaches from Visakhapatnam across Andhra Pradesh & neighbouring states.',
  'Planning an outstation pilgrimage, family visit or weekend getaway from Vizag? Send us your route, dates and passenger count for a straightforward custom quote with a clean AC vehicle.', ARRAY['One-way and multi-day round trips', 'Sedans, 6+1 MUVs, SUVs, Tempo Travellers & Buses', 'Direct fare confirmation by phone or WhatsApp']::text[], ARRAY['Toyota Innova Crysta', 'Mahindra XUV700', 'Maruti Suzuki Ertiga']::text[],
  'route', '/media/photos/fortuner-white-hills-01.webp', 3, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.services (
  id, slug, title, short_description, description, highlights, ideal_vehicles,
  icon_name, image, sort_order, is_published
) VALUES (
  'srv-airport', 'airport-railway-transfers', 'Airport & Railway Transfers', 'Scheduled pickups and drops between Madhurawada, Visakhapatnam Airport (VTZ) and Visakhapatnam Railway Station.',
  'Share your flight or train arrival details and pickup address for punctual, hassle-free station and airport transfers for individuals, families or incoming groups.', ARRAY['Single-cab and group-van transfers', 'Direct driver coordination via phone & WhatsApp', 'Cars, SUVs & Force Urbania vans available']::text[], ARRAY['Maruti Suzuki Dzire', 'Honda Amaze', 'Kia Carens', 'Force Urbania']::text[],
  'plane', '/media/photos/amaze-white-side-01.webp', 4, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.services (
  id, slug, title, short_description, description, highlights, ideal_vehicles,
  icon_name, image, sort_order, is_published
) VALUES (
  'srv-wedding', 'wedding-event-transport', 'Wedding & Event Transport', 'Luxury cars for bridal/VIP arrivals plus tempo travellers and AC tourist buses for wedding guests.',
  'Coordinate every vehicle for weddings and family functions under one roof — from Audi, BMW and Fortuner cars for VIP guests to Tempo Travellers and full-size AC coach buses for guest shuttles.', ARRAY['BMW X5/X7, Audi Sedan, Toyota Fortuner & Mahindra Thar', 'Tempo Travellers and AC Tourist Buses for guest movement', 'Multi-vehicle quotes tailored to your event schedule']::text[], ARRAY['Audi Luxury Sedan', 'BMW X5 / X7', 'Toyota Fortuner', 'AC Tourist Coach Bus']::text[],
  'sparkles', '/media/photos/audi-white-angle-02.webp', 5, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.services (
  id, slug, title, short_description, description, highlights, ideal_vehicles,
  icon_name, image, sort_order, is_published
) VALUES (
  'srv-group', 'group-corporate-travel', 'Group & Corporate Travel', 'Force Tempo Travellers, Force Urbania vans and AC tourist buses for office outings, college trips and group tours.',
  'Move teams, college batches, pilgrim groups or extended families together in comfort with our Force Urbania vans, Force Tempo Travellers and AC coach buses.', ARRAY['Pushback seating, curtains & AC cabins', 'Force Urbania, Tempo Travellers & AC Tourist Coaches', 'Custom itineraries for Vizag, Araku & outstation']::text[], ARRAY['Force Tempo Traveller', 'Force Urbania', 'AC Tourist Coach Bus']::text[],
  'users', '/media/photos/bus-blue-night-side-02.webp', 6, true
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
  is_published = EXCLUDED.is_published;

-- 5. Gallery Photos & Videos (excluding brand logos & marketing posters)
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0033', 'Force Tempo Traveller', '/media/photos/tempo-traveller-interior-01.webp', '/media/thumbs/tempo-traveller-interior-01.webp',
  'photo', 'tempo-traveller-vans', 'interior', 'landscape',
  1280, 960, '50% 55%', 'cover', NULL, NULL, false, true,
  true, 'Excluded from public gallery: headrest covers show "SRI SAI DURGA" / "KS TRAVELS"', 1, false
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0034', 'Force Tempo Traveller', '/media/photos/tempo-traveller-blue-decals-01.webp', '/media/thumbs/tempo-traveller-blue-decals-01.webp',
  'photo', 'tempo-traveller-vans', 'exterior', 'landscape',
  1600, 739, '50% 60%', 'contain-blur', NULL, NULL, false, true,
  true, 'Excluded from public gallery: shows "SLG TRAVELS" decal on side', 2, false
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0035', 'Force Tempo Traveller', '/media/photos/tempo-traveller-interior-02.webp', '/media/thumbs/tempo-traveller-interior-02.webp',
  'photo', 'tempo-traveller-vans', 'interior', 'landscape',
  1600, 739, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 3, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0036', 'AC Sedan', '/media/photos/maruti-sedan-white-front.webp', '/media/thumbs/maruti-sedan-white-front.webp',
  'photo', 'cars', 'exterior', 'portrait',
  921, 1145, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  true, 'White Maruti sedan (AP39WT0976) — styled grille resembles Ciaz/custom Dzire; confirm exact model', 4, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0037', 'Force Tempo Traveller', '/media/photos/tempo-traveller-front-garland-02.webp', '/media/thumbs/tempo-traveller-front-garland-02.webp',
  'photo', 'tempo-traveller-vans', 'exterior', 'portrait',
  739, 1600, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 5, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0038', 'Force Tempo Traveller', '/media/photos/tempo-traveller-interior-03.webp', '/media/thumbs/tempo-traveller-interior-03.webp',
  'photo', 'tempo-traveller-vans', 'interior', 'landscape',
  1280, 960, '50% 55%', 'cover', NULL, NULL, false, true,
  true, 'Excluded from public gallery: headrest covers show "SRI SAI DURGA"', 6, false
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0039', 'Force Tempo Traveller', '/media/photos/tempo-traveller-highway-03.webp', '/media/thumbs/tempo-traveller-highway-03.webp',
  'photo', 'tempo-traveller-vans', 'exterior', 'landscape',
  1600, 739, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 7, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0040', 'Force Tempo Traveller', '/media/photos/tempo-traveller-interior-04.webp', '/media/thumbs/tempo-traveller-interior-04.webp',
  'photo', 'tempo-traveller-vans', 'interior', 'landscape',
  1280, 960, '50% 55%', 'cover', NULL, NULL, false, false,
  false, NULL, 8, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0041', 'Force Tempo Traveller', '/media/photos/tempo-traveller-interior-05.webp', '/media/thumbs/tempo-traveller-interior-05.webp',
  'photo', 'tempo-traveller-vans', 'interior', 'landscape',
  1600, 1200, '50% 55%', 'cover', NULL, NULL, false, false,
  false, NULL, 9, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0042', 'Force Tempo Traveller', '/media/photos/tempo-traveller-red-shankar-04.webp', '/media/thumbs/tempo-traveller-red-shankar-04.webp',
  'photo', 'tempo-traveller-vans', 'exterior', 'landscape',
  1152, 863, '50% 55%', 'cover', NULL, NULL, false, false,
  false, NULL, 10, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0043', 'Force Tempo Traveller', '/media/photos/tempo-traveller-interior-06.webp', '/media/thumbs/tempo-traveller-interior-06.webp',
  'photo', 'tempo-traveller-vans', 'interior', 'portrait',
  960, 1280, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 11, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0044', 'Force Tempo Traveller', '/media/photos/tempo-traveller-front-shankar-05.webp', '/media/thumbs/tempo-traveller-front-shankar-05.webp',
  'photo', 'tempo-traveller-vans', 'exterior', 'portrait',
  863, 1152, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 12, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0045', 'Force Tempo Traveller', '/media/photos/tempo-traveller-interior-07.webp', '/media/thumbs/tempo-traveller-interior-07.webp',
  'photo', 'tempo-traveller-vans', 'interior', 'portrait',
  960, 1280, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 13, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0046', 'Force Tempo Traveller', '/media/photos/tempo-traveller-rear-shankar-06.webp', '/media/thumbs/tempo-traveller-rear-shankar-06.webp',
  'photo', 'tempo-traveller-vans', 'exterior', 'portrait',
  863, 1152, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 14, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0049', 'Force Tempo Traveller', '/media/photos/tempo-traveller-interior-08.webp', '/media/thumbs/tempo-traveller-interior-08.webp',
  'photo', 'tempo-traveller-vans', 'interior', 'portrait',
  738, 1600, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 15, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0050', 'BMW X5', '/media/photos/bmw-x5-white-front-01.webp', '/media/thumbs/bmw-x5-white-front-01.webp',
  'photo', 'luxury-premium', 'exterior', 'portrait',
  768, 1214, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 16, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0051', 'BMW X7', '/media/photos/bmw-x7-white-front-02.webp', '/media/thumbs/bmw-x7-white-front-02.webp',
  'photo', 'luxury-premium', 'exterior', 'portrait',
  864, 1231, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 17, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0052', 'Hyundai Creta', '/media/photos/creta-white-front-01.webp', '/media/thumbs/creta-white-front-01.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  737, 1194, '50% 72%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 18, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0053', 'Hyundai Creta', '/media/photos/creta-white-angle-02.webp', '/media/thumbs/creta-white-angle-02.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  896, 1194, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 19, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0054', 'Mahindra XUV700', '/media/photos/xuv700-navy-rain-01.webp', '/media/thumbs/xuv700-navy-rain-01.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  768, 1200, '50% 72%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 20, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0055', 'Mahindra XUV700', '/media/photos/xuv700-navy-showroom-02.webp', '/media/thumbs/xuv700-navy-showroom-02.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  832, 1099, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 21, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0056', 'Maruti Suzuki Dzire', '/media/photos/dzire-grey-front.webp', '/media/thumbs/dzire-grey-front.webp',
  'photo', 'cars', 'exterior', 'portrait',
  896, 1195, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 22, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0057', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-white-angle-01.webp', '/media/thumbs/ertiga-white-angle-01.webp',
  'photo', 'cars', 'exterior', 'portrait',
  960, 1280, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 23, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0058', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-white-angle-02.webp', '/media/thumbs/ertiga-white-angle-02.webp',
  'photo', 'cars', 'exterior', 'portrait',
  960, 1280, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 24, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0059', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-white-side-03.webp', '/media/thumbs/ertiga-white-side-03.webp',
  'photo', 'cars', 'exterior', 'landscape',
  1280, 960, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 25, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0060', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-white-side-04.webp', '/media/thumbs/ertiga-white-side-04.webp',
  'photo', 'cars', 'exterior', 'landscape',
  1280, 960, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 26, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0061', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-white-rear-05.webp', '/media/thumbs/ertiga-white-rear-05.webp',
  'photo', 'cars', 'exterior', 'portrait',
  960, 1280, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 27, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0063', 'Midsize SUV', '/media/photos/grand-vitara-silver-angle-01.webp', '/media/thumbs/grand-vitara-silver-angle-01.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  762, 1256, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  true, 'Identified visually as Maruti Suzuki Grand Vitara (showroom)', 28, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0064', 'Midsize SUV', '/media/photos/grand-vitara-silver-rear-02.webp', '/media/thumbs/grand-vitara-silver-rear-02.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  864, 1096, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  true, 'GRAND VITARA badge visible on tailgate', 29, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0065', 'Midsize SUV', '/media/photos/grand-vitara-silver-front-03.webp', '/media/thumbs/grand-vitara-silver-front-03.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  864, 1103, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  true, 'Identified visually as Maruti Suzuki Grand Vitara (showroom)', 30, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0066', 'Honda Amaze', '/media/photos/amaze-white-side-01.webp', '/media/thumbs/amaze-white-side-01.webp',
  'photo', 'cars', 'exterior', 'landscape',
  1173, 832, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 31, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0067', 'Honda Amaze', '/media/photos/amaze-white-front-02.webp', '/media/thumbs/amaze-white-front-02.webp',
  'photo', 'cars', 'exterior', 'landscape',
  1184, 864, '50% 58%', 'cover', NULL, NULL, false, false,
  false, NULL, 32, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0068', 'Honda Amaze', '/media/photos/amaze-white-profile-03.webp', '/media/thumbs/amaze-white-profile-03.webp',
  'photo', 'cars', 'exterior', 'landscape',
  735, 487, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 33, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0069', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-silver-side-06.webp', '/media/thumbs/ertiga-silver-side-06.webp',
  'photo', 'cars', 'exterior', 'landscape',
  1600, 1200, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 34, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0070', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-silver-rear-07.webp', '/media/thumbs/ertiga-silver-rear-07.webp',
  'photo', 'cars', 'exterior', 'landscape',
  1600, 1200, '50% 58%', 'cover', NULL, NULL, false, false,
  false, NULL, 35, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0071', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-silver-angle-08.webp', '/media/thumbs/ertiga-silver-angle-08.webp',
  'photo', 'cars', 'exterior', 'landscape',
  1600, 1200, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 36, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0072', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-silver-front-09.webp', '/media/thumbs/ertiga-silver-front-09.webp',
  'photo', 'cars', 'exterior', 'portrait',
  1200, 1600, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 37, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0073', 'Maruti Suzuki Brezza', '/media/photos/brezza-white-side-01.webp', '/media/thumbs/brezza-white-side-01.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  736, 981, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 38, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0074', 'Maruti Suzuki Brezza', '/media/photos/brezza-white-front-02.webp', '/media/thumbs/brezza-white-front-02.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  864, 1107, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 39, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0075', 'Compact Crossover SUV', '/media/photos/fronx-white-angle-01.webp', '/media/thumbs/fronx-white-angle-01.webp',
  'photo', 'suv-muv', 'exterior', 'landscape',
  1329, 736, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  true, 'Identified visually as Maruti Suzuki Fronx (Nexa crossover), distinct from Brezza', 40, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0076', 'Maruti Suzuki Brezza', '/media/photos/brezza-white-angle-03.webp', '/media/thumbs/brezza-white-angle-03.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  864, 1099, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 41, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0077', 'Compact Crossover SUV', '/media/photos/fronx-white-showroom-02.webp', '/media/thumbs/fronx-white-showroom-02.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  839, 1100, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  true, 'Identified visually as Maruti Suzuki Fronx in Nexa showroom', 42, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0078', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-white-trees-10.webp', '/media/thumbs/ertiga-white-trees-10.webp',
  'photo', 'cars', 'exterior', 'landscape',
  1280, 721, '50% 65%', 'cover', NULL, NULL, false, false,
  false, NULL, 43, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0079', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-white-palms-11.webp', '/media/thumbs/ertiga-white-palms-11.webp',
  'photo', 'cars', 'exterior', 'portrait',
  928, 1037, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 44, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0080', 'Maruti Suzuki Brezza', '/media/photos/brezza-white-rear-04.webp', '/media/thumbs/brezza-white-rear-04.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  864, 1104, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 45, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0081', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-white-road-12.webp', '/media/thumbs/ertiga-white-road-12.webp',
  'photo', 'cars', 'exterior', 'portrait',
  768, 1252, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 46, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0082', 'Toyota Fortuner', '/media/photos/fortuner-white-hills-01.webp', '/media/thumbs/fortuner-white-hills-01.webp',
  'photo', 'luxury-premium', 'exterior', 'portrait',
  960, 1005, '50% 72%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 47, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0083', 'Mahindra Thar', '/media/photos/thar-black-front-01.webp', '/media/thumbs/thar-black-front-01.webp',
  'photo', 'luxury-premium', 'exterior', 'portrait',
  672, 1456, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 48, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0084', 'Mahindra Thar', '/media/photos/thar-black-angle-02.webp', '/media/thumbs/thar-black-angle-02.webp',
  'photo', 'luxury-premium', 'exterior', 'portrait',
  832, 1156, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 49, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0085', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-white-front-13.webp', '/media/thumbs/ertiga-white-front-13.webp',
  'photo', 'cars', 'exterior', 'portrait',
  960, 1280, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 50, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0086', 'Toyota Innova Crysta', '/media/photos/innova-crysta-white-front-01.webp', '/media/thumbs/innova-crysta-white-front-01.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  704, 1387, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 51, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0087', 'Mahindra Thar', '/media/photos/thar-black-street-03.webp', '/media/thumbs/thar-black-street-03.webp',
  'photo', 'luxury-premium', 'exterior', 'portrait',
  768, 1263, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  true, 'Top edge has partial shop sign reflection/crop', 52, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0088', 'Kia Carens', '/media/photos/kia-carens-grey-front-01.webp', '/media/thumbs/kia-carens-grey-front-01.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  896, 1068, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 53, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0089', 'Toyota Innova Crysta', '/media/photos/innova-crysta-white-rear-02.webp', '/media/thumbs/innova-crysta-white-rear-02.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  704, 1381, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 54, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0090', 'Kia Carens', '/media/photos/kia-carens-grey-rear-02.webp', '/media/thumbs/kia-carens-grey-rear-02.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  896, 1070, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 55, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0091', 'Maruti Suzuki Dzire', '/media/photos/dzire-silver-coastal-01.webp', '/media/thumbs/dzire-silver-coastal-01.webp',
  'photo', 'cars', 'exterior', 'portrait',
  864, 1099, '50% 78%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 56, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0092', 'Maruti Suzuki Dzire', '/media/photos/dzire-silver-coastal-02.webp', '/media/thumbs/dzire-silver-coastal-02.webp',
  'photo', 'cars', 'exterior', 'portrait',
  768, 1259, '50% 78%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 57, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0093', 'Compact Crossover SUV', '/media/photos/fronx-white-front-03.webp', '/media/thumbs/fronx-white-front-03.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  768, 1221, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  true, 'Identified visually as Maruti Suzuki Fronx', 58, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0094', 'Maruti Suzuki Baleno', '/media/photos/baleno-blue-side-01.webp', '/media/thumbs/baleno-blue-side-01.webp',
  'photo', 'cars', 'exterior', 'portrait',
  736, 981, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 59, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0095', 'Kia Carens', '/media/photos/kia-carens-grey-side-03.webp', '/media/thumbs/kia-carens-grey-side-03.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  736, 981, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 60, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0096', 'AC Tourist Coach Bus', '/media/photos/bus-white-front-01.webp', '/media/thumbs/bus-white-front-01.webp',
  'photo', 'buses', 'exterior', 'portrait',
  867, 1059, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 61, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0097', 'AC Tourist Coach Bus', '/media/photos/bus-blue-night-side-02.webp', '/media/thumbs/bus-blue-night-side-02.webp',
  'photo', 'buses', 'exterior', 'landscape',
  1184, 772, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 62, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0098', 'AC Tourist Coach Bus', '/media/photos/bus-white-windshield-03.webp', '/media/thumbs/bus-white-windshield-03.webp',
  'photo', 'buses', 'exterior', 'landscape',
  1024, 944, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 63, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0099', 'Force Urbania', '/media/photos/urbania-grey-side-01.webp', '/media/thumbs/urbania-grey-side-01.webp',
  'photo', 'tempo-traveller-vans', 'exterior', 'landscape',
  1155, 754, '50% 62%', 'cover', NULL, NULL, false, false,
  false, NULL, 64, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0100', 'Force Urbania', '/media/photos/urbania-grey-front-02.webp', '/media/thumbs/urbania-grey-front-02.webp',
  'photo', 'tempo-traveller-vans', 'exterior', 'portrait',
  827, 1054, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 65, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0101', 'AC Tourist Coach Bus', '/media/photos/bus-white-rear-night-04.webp', '/media/thumbs/bus-white-rear-night-04.webp',
  'photo', 'buses', 'exterior', 'portrait',
  739, 1184, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 66, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0102', 'AC Tourist Coach Bus', '/media/photos/bus-white-side-05.webp', '/media/thumbs/bus-white-side-05.webp',
  'photo', 'buses', 'exterior', 'landscape',
  1118, 864, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 67, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0103', 'AC Tourist Coach Bus', '/media/photos/bus-white-fuel-station-06.webp', '/media/thumbs/bus-white-fuel-station-06.webp',
  'photo', 'buses', 'exterior', 'portrait',
  864, 1065, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 68, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0104', 'Force Tempo Traveller', '/media/photos/tempo-traveller-rear-synaty-07.webp', '/media/thumbs/tempo-traveller-rear-synaty-07.webp',
  'photo', 'tempo-traveller-vans', 'exterior', 'portrait',
  759, 1184, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 69, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0105', 'AC Tourist Coach Bus', '/media/photos/bus-white-depot-07.webp', '/media/thumbs/bus-white-depot-07.webp',
  'photo', 'buses', 'exterior', 'landscape',
  1118, 864, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 70, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0106', 'Force Tempo Traveller', '/media/photos/tempo-traveller-night-front-08.webp', '/media/thumbs/tempo-traveller-night-front-08.webp',
  'photo', 'tempo-traveller-vans', 'exterior', 'portrait',
  822, 1093, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 71, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0107', 'AC Tourist Coach Bus', '/media/photos/bus-white-tourist-front-08.webp', '/media/thumbs/bus-white-tourist-front-08.webp',
  'photo', 'buses', 'exterior', 'portrait',
  823, 1051, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 72, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0108', 'Force Tempo Traveller', '/media/photos/tempo-traveller-night-lights-09.webp', '/media/thumbs/tempo-traveller-night-lights-09.webp',
  'photo', 'tempo-traveller-vans', 'exterior', 'portrait',
  927, 1024, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 73, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0109', 'AC Sedan', '/media/photos/dzire-silver-coastal-03.webp', '/media/thumbs/dzire-silver-coastal-03.webp',
  'photo', 'cars', 'exterior', 'portrait',
  736, 981, '50% 78%', 'contain-blur', NULL, NULL, false, false,
  true, 'Shows temporary registration plate T0225KL1369C instead of Shankar Travels plate', 74, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0110', 'AC Tourist Coach Bus', '/media/photos/bus-interior-blue-led-01.webp', '/media/thumbs/bus-interior-blue-led-01.webp',
  'photo', 'buses', 'interior', 'landscape',
  736, 552, '50% 55%', 'cover', NULL, NULL, false, false,
  false, NULL, 75, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0111', 'AC Tourist Coach Bus', '/media/photos/bus-interior-amber-02.webp', '/media/thumbs/bus-interior-amber-02.webp',
  'photo', 'buses', 'interior', 'portrait',
  736, 929, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 76, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0112', 'AC Tourist Coach Bus', '/media/photos/bus-interior-aisle-03.webp', '/media/thumbs/bus-interior-aisle-03.webp',
  'photo', 'buses', 'interior', 'portrait',
  736, 981, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 77, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0113', 'AC Tourist Coach Bus', '/media/photos/bus-interior-white-seats-04.webp', '/media/thumbs/bus-interior-white-seats-04.webp',
  'photo', 'buses', 'interior', 'portrait',
  736, 981, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 78, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0114', 'AC Tourist Coach Bus', '/media/photos/bus-interior-grey-seats-05.webp', '/media/thumbs/bus-interior-grey-seats-05.webp',
  'photo', 'buses', 'interior', 'portrait',
  736, 981, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 79, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0115', 'Maruti Suzuki Dzire', '/media/photos/dzire-silver-coastal-04.webp', '/media/thumbs/dzire-silver-coastal-04.webp',
  'photo', 'cars', 'exterior', 'portrait',
  736, 1308, '50% 78%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 80, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0116', 'AC Tourist Coach Bus', '/media/photos/bus-white-night-side-09.webp', '/media/thumbs/bus-white-night-side-09.webp',
  'photo', 'buses', 'exterior', 'landscape',
  1100, 813, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 81, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0117', 'Maruti Suzuki Baleno', '/media/photos/baleno-blue-rear-02.webp', '/media/thumbs/baleno-blue-rear-02.webp',
  'photo', 'cars', 'exterior', 'portrait',
  864, 1098, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 82, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0118', 'AC Tourist Coach Bus', '/media/photos/bus-fleet-night-10.webp', '/media/thumbs/bus-fleet-night-10.webp',
  'photo', 'buses', 'exterior', 'landscape',
  1184, 864, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 83, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0119', 'Audi A4 / A6 Sedan', '/media/photos/audi-white-front-01.webp', '/media/thumbs/audi-white-front-01.webp',
  'photo', 'luxury-premium', 'exterior', 'portrait',
  896, 1043, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 84, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0120', 'Toyota Fortuner Legender', '/media/photos/fortuner-legender-white-02.webp', '/media/thumbs/fortuner-legender-white-02.webp',
  'photo', 'luxury-premium', 'exterior', 'portrait',
  768, 1196, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 85, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0121', 'Maruti Suzuki Baleno', '/media/photos/baleno-blue-front-03.webp', '/media/thumbs/baleno-blue-front-03.webp',
  'photo', 'cars', 'exterior', 'portrait',
  864, 1101, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 86, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0122', 'Toyota Innova', '/media/photos/innova-white-angle-03.webp', '/media/thumbs/innova-white-angle-03.webp',
  'photo', 'suv-muv', 'exterior', 'landscape',
  911, 896, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 87, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0123', 'AC Tourist Coach Bus', '/media/photos/bus-shankar-front-11.webp', '/media/thumbs/bus-shankar-front-11.webp',
  'photo', 'buses', 'exterior', 'portrait',
  832, 1118, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 88, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0124', 'Mahindra Scorpio-N', '/media/photos/scorpio-n-white-hills-01.webp', '/media/thumbs/scorpio-n-white-hills-01.webp',
  'photo', 'suv-muv', 'exterior', 'portrait',
  864, 1080, '50% 72%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 89, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0125', 'AC Tourist Coach Bus', '/media/photos/bus-interior-pink-neon-06.webp', '/media/thumbs/bus-interior-pink-neon-06.webp',
  'photo', 'buses', 'interior', 'landscape',
  736, 552, '50% 55%', 'cover', NULL, NULL, false, false,
  false, NULL, 90, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0126', 'Force Urbania', '/media/photos/urbania-grey-profile-03.webp', '/media/thumbs/urbania-grey-profile-03.webp',
  'photo', 'tempo-traveller-vans', 'exterior', 'landscape',
  1024, 907, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 91, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0127', 'Audi A4 / A6 Sedan', '/media/photos/audi-white-angle-02.webp', '/media/thumbs/audi-white-angle-02.webp',
  'photo', 'luxury-premium', 'exterior', 'portrait',
  896, 1030, '50% 72%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 92, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0128', 'Force Tempo Traveller', '/media/photos/tempo-traveller-interior-ambient-09.webp', '/media/thumbs/tempo-traveller-interior-ambient-09.webp',
  'photo', 'tempo-traveller-vans', 'interior', 'landscape',
  736, 552, '50% 55%', 'cover', NULL, NULL, false, false,
  false, NULL, 93, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0129', 'AC Tourist Coach Bus', '/media/photos/bus-white-gold-stripe-12.webp', '/media/thumbs/bus-white-gold-stripe-12.webp',
  'photo', 'buses', 'exterior', 'landscape',
  1112, 864, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 94, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0130', 'AC Sedan', '/media/photos/maruti-sedan-white-front-02.webp', '/media/thumbs/maruti-sedan-white-front-02.webp',
  'photo', 'cars', 'exterior', 'portrait',
  768, 1210, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  true, 'Same white Maruti sedan style as WA0036; confirm Dzire vs Ciaz', 95, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0131', 'Force Tempo Traveller', '/media/photos/tempo-traveller-white-front-10.webp', '/media/thumbs/tempo-traveller-white-front-10.webp',
  'photo', 'tempo-traveller-vans', 'exterior', 'portrait',
  773, 1184, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 96, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0132', 'AC Tourist Coach Bus', '/media/photos/bus-white-night-red-13.webp', '/media/thumbs/bus-white-night-red-13.webp',
  'photo', 'buses', 'exterior', 'landscape',
  1135, 864, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 97, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0133', 'Force Tempo Traveller', '/media/photos/tempo-traveller-interior-luxury-10.webp', '/media/thumbs/tempo-traveller-interior-luxury-10.webp',
  'photo', 'tempo-traveller-vans', 'interior', 'portrait',
  736, 981, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 98, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0134', 'MUV Leather Cabin Interior', '/media/photos/ertiga-tan-bench-interior-06.webp', '/media/thumbs/ertiga-tan-bench-interior-06.webp',
  'photo', 'cars', 'interior', 'portrait',
  720, 1280, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  true, 'Tan quilted leather rear bench — appears to be Ertiga/Innova MUV interior; confirm exact vehicle', 99, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0135', 'AC Tourist Coach Bus', '/media/photos/bus-interior-night-blue-07.webp', '/media/thumbs/bus-interior-night-blue-07.webp',
  'photo', 'buses', 'interior', 'portrait',
  736, 981, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 100, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0137', 'AC Tourist Coach Bus', '/media/photos/bus-interior-night-cabin-08.webp', '/media/thumbs/bus-interior-night-cabin-08.webp',
  'photo', 'buses', 'interior', 'portrait',
  736, 1308, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 101, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0138', 'AC Tourist Coach Bus', '/media/photos/bus-interior-black-recliners-09.webp', '/media/thumbs/bus-interior-black-recliners-09.webp',
  'photo', 'buses', 'interior', 'landscape',
  736, 552, '50% 55%', 'cover', NULL, NULL, false, false,
  false, NULL, 102, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0139', 'AC Tourist Coach Bus', '/media/photos/bus-interior-lit-steps-10.webp', '/media/thumbs/bus-interior-lit-steps-10.webp',
  'photo', 'buses', 'interior', 'portrait',
  736, 1104, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 103, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0140', 'AC Tourist Coach Bus', '/media/photos/bus-interior-2x2-seating-11.webp', '/media/thumbs/bus-interior-2x2-seating-11.webp',
  'photo', 'buses', 'interior', 'portrait',
  736, 1354, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 104, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0141', 'AC Tourist Coach Bus', '/media/photos/bus-interior-tan-recliners-12.webp', '/media/thumbs/bus-interior-tan-recliners-12.webp',
  'photo', 'buses', 'interior', 'landscape',
  640, 480, '50% 55%', 'cover', NULL, NULL, false, false,
  false, NULL, 105, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0142', 'AC Tourist Coach Bus', '/media/photos/bus-interior-blue-glow-13.webp', '/media/thumbs/bus-interior-blue-glow-13.webp',
  'photo', 'buses', 'interior', 'portrait',
  683, 1024, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 106, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0143', 'Force Tempo Traveller', '/media/photos/tempo-traveller-rain-front-11.webp', '/media/thumbs/tempo-traveller-rain-front-11.webp',
  'photo', 'tempo-traveller-vans', 'exterior', 'portrait',
  582, 1280, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 107, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0144', 'AC Tourist Coach Bus', '/media/photos/bus-interior-ceiling-art-14.webp', '/media/thumbs/bus-interior-ceiling-art-14.webp',
  'photo', 'buses', 'interior', 'portrait',
  577, 1280, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 108, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0145', 'AC Tourist Coach Bus', '/media/photos/bus-interior-warm-lights-15.webp', '/media/thumbs/bus-interior-warm-lights-15.webp',
  'photo', 'buses', 'interior', 'landscape',
  1280, 577, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 109, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0146', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-leather-interior-01.webp', '/media/thumbs/ertiga-leather-interior-01.webp',
  'photo', 'cars', 'interior', 'portrait',
  803, 1428, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 110, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0147', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-leather-interior-02.webp', '/media/thumbs/ertiga-leather-interior-02.webp',
  'photo', 'cars', 'interior', 'portrait',
  720, 1280, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 111, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0148', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-leather-interior-03.webp', '/media/thumbs/ertiga-leather-interior-03.webp',
  'photo', 'cars', 'interior', 'portrait',
  720, 1280, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 112, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0149', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-leather-door-04.webp', '/media/thumbs/ertiga-leather-door-04.webp',
  'photo', 'cars', 'interior', 'portrait',
  803, 1428, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 113, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0151', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-leather-interior-05.webp', '/media/thumbs/ertiga-leather-interior-05.webp',
  'photo', 'cars', 'interior', 'portrait',
  720, 1280, '50% 55%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 114, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0152', 'Maruti Suzuki Ertiga', '/media/photos/ertiga-white-palms-14.webp', '/media/thumbs/ertiga-white-palms-14.webp',
  'photo', 'cars', 'exterior', 'portrait',
  1200, 1600, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 115, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0162', 'Mahindra Thar', '/media/photos/thar-black-front-04.webp', '/media/thumbs/thar-black-front-04.webp',
  'photo', 'luxury-premium', 'exterior', 'portrait',
  720, 1280, '50% 60%', 'contain-blur', NULL, NULL, false, false,
  false, NULL, 116, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0163', 'Mahindra Thar', '/media/photos/thar-black-side-05.webp', '/media/thumbs/thar-black-side-05.webp',
  'photo', 'luxury-premium', 'exterior', 'landscape',
  1599, 899, '50% 58%', 'cover', NULL, NULL, false, false,
  false, NULL, 117, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0164', 'Mahindra Thar', '/media/photos/thar-black-wheel-06.webp', '/media/thumbs/thar-black-wheel-06.webp',
  'photo', 'luxury-premium', 'exterior', 'landscape',
  1280, 720, '50% 60%', 'cover', NULL, NULL, false, false,
  false, NULL, 118, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0165', 'Mahindra Thar', '/media/photos/thar-black-rear-angle-07.webp', '/media/thumbs/thar-black-rear-angle-07.webp',
  'photo', 'luxury-premium', 'exterior', 'landscape',
  1599, 899, '50% 58%', 'cover', NULL, NULL, false, false,
  false, NULL, 119, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0166', 'Mahindra Thar', '/media/photos/thar-black-front-angle-08.webp', '/media/thumbs/thar-black-front-angle-08.webp',
  'photo', 'luxury-premium', 'exterior', 'landscape',
  1280, 720, '50% 58%', 'cover', NULL, NULL, false, false,
  false, NULL, 120, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, focus, fit, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'wa0167', 'Force Tempo Traveller', '/media/photos/tempo-traveller-interior-purple-11.webp', '/media/thumbs/tempo-traveller-interior-purple-11.webp',
  'photo', 'tempo-traveller-vans', 'interior', 'landscape',
  736, 552, '50% 55%', 'cover', NULL, NULL, false, false,
  false, NULL, 121, true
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
  is_published = EXCLUDED.is_published;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'vid-20261212-wa0047', 'Luxury Coach Bus Interior Walkthrough', '/media/videos/bus-interior-walkthrough-portrait.mp4', '/media/videos/bus-interior-walkthrough-portrait-poster.webp',
  'video', 'buses', 'video', 'portrait',
  480, 854,
  '/media/videos/bus-interior-walkthrough-portrait-poster.webp', 15, false, false,
  false, NULL, 122, true
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  src = EXCLUDED.src,
  thumb = EXCLUDED.thumb,
  category = EXCLUDED.category,
  poster = EXCLUDED.poster,
  duration_sec = EXCLUDED.duration_sec,
  click_to_load = EXCLUDED.click_to_load,
  sort_order = EXCLUDED.sort_order;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'vid-20261212-wa0048', 'Maruti Ertiga Leather Cabin Tour', '/media/videos/ertiga-tan-leather-interior.mp4', '/media/videos/ertiga-tan-leather-interior-poster.webp',
  'video', 'cars', 'video', 'landscape',
  1280, 720,
  '/media/videos/ertiga-tan-leather-interior-poster.webp', 21, false, false,
  false, NULL, 123, true
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  src = EXCLUDED.src,
  thumb = EXCLUDED.thumb,
  category = EXCLUDED.category,
  poster = EXCLUDED.poster,
  duration_sec = EXCLUDED.duration_sec,
  click_to_load = EXCLUDED.click_to_load,
  sort_order = EXCLUDED.sort_order;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'vid-20261212-wa0150', 'AC Bus Ambient LED Lighting', '/media/videos/bus-ambient-lighting-tour.mp4', '/media/videos/bus-ambient-lighting-tour-poster.webp',
  'video', 'buses', 'video', 'portrait',
  480, 854,
  '/media/videos/bus-ambient-lighting-tour-poster.webp', 15, false, false,
  false, NULL, 124, true
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  src = EXCLUDED.src,
  thumb = EXCLUDED.thumb,
  category = EXCLUDED.category,
  poster = EXCLUDED.poster,
  duration_sec = EXCLUDED.duration_sec,
  click_to_load = EXCLUDED.click_to_load,
  sort_order = EXCLUDED.sort_order;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'vid-20261212-wa0154', 'Tourist Bus Full Interior & Lighting Tour', '/media/videos/bus-party-lights-full-tour.mp4', '/media/videos/bus-party-lights-full-tour-poster.webp',
  'video', 'buses', 'video', 'portrait',
  480, 854,
  '/media/videos/bus-party-lights-full-tour-poster.webp', 66, true, false,
  false, NULL, 125, true
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  src = EXCLUDED.src,
  thumb = EXCLUDED.thumb,
  category = EXCLUDED.category,
  poster = EXCLUDED.poster,
  duration_sec = EXCLUDED.duration_sec,
  click_to_load = EXCLUDED.click_to_load,
  sort_order = EXCLUDED.sort_order;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'vid-20261212-wa0160', 'Pushback Recliner Seating Preview', '/media/videos/bus-seating-cabin-clip-01.mp4', '/media/videos/bus-seating-cabin-clip-01-poster.webp',
  'video', 'buses', 'video', 'portrait',
  480, 854,
  '/media/videos/bus-seating-cabin-clip-01-poster.webp', 17, false, false,
  false, NULL, 126, true
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  src = EXCLUDED.src,
  thumb = EXCLUDED.thumb,
  category = EXCLUDED.category,
  poster = EXCLUDED.poster,
  duration_sec = EXCLUDED.duration_sec,
  click_to_load = EXCLUDED.click_to_load,
  sort_order = EXCLUDED.sort_order;
INSERT INTO public.gallery_items (
  id, title, src, thumb, media_type, category, view_type, orientation,
  width, height, poster, duration_sec, click_to_load, exclude_from_gallery,
  needs_review, review_note, sort_order, is_published
) VALUES (
  'vid-20261212-wa0161', 'Coach Cabin & Luggage Bay Preview', '/media/videos/bus-seating-cabin-clip-02.mp4', '/media/videos/bus-seating-cabin-clip-02-poster.webp',
  'video', 'buses', 'video', 'portrait',
  480, 854,
  '/media/videos/bus-seating-cabin-clip-02-poster.webp', 20, false, false,
  false, NULL, 127, true
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  src = EXCLUDED.src,
  thumb = EXCLUDED.thumb,
  category = EXCLUDED.category,
  poster = EXCLUDED.poster,
  duration_sec = EXCLUDED.duration_sec,
  click_to_load = EXCLUDED.click_to_load,
  sort_order = EXCLUDED.sort_order;