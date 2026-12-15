# Shankar Travels

Website and admin panel for **Shankar Travels**, a private cab, tempo traveller and bus rental business in Madhurawada, Visakhapatnam (Vizag), Andhra Pradesh.

The site is **enquiry-led**: visitors send trip details through a form, a WhatsApp message or a phone call. The owner replies with a fare and confirms the booking manually from the admin panel. There is no online payment and no live GPS tracking.

> Built by Lichi Digital (Advanced package: website + admin dashboard).

---

## Features

### Public website
- Home page with hero, quick quote form, trust tiles, featured fleet, services, popular tours, booking steps, gallery strip and map
- Fleet listing with category filters, plus a detail page for each vehicle
- Services pages (local sightseeing, Araku tours, outstation, airport and railway transfers, weddings and events, group and corporate travel)
- Tour packages with real tariffs and a numbered Araku itinerary
- Explore page (Vizag and Araku highlights), gallery with lightbox and click-to-load videos, About, Book, Privacy and Terms
- Mobile-first: sticky bottom bar (Call | WhatsApp | Book), floating WhatsApp button on desktop
- Booking enquiry saved to the database, followed by a "Send on WhatsApp" button with a pre-filled message
- Spam protection: honeypot field and rate limiting on the enquiry API
- Works **without Supabase** using built-in seed data (read-only fallback), so the site never shows a blank page

### Admin panel (`/admin`)
- Email and password login (Supabase Auth), admin-only access
- Dashboard with enquiry counts and status breakdown
- Enquiries and bookings: search, filters, status flow (New → Contacted → Quoted → Confirmed → Completed / Cancelled), quoted fare, internal notes, vehicle and driver assignment, WhatsApp and Call shortcuts, CSV export
- Vehicles, tours and packages, services, drivers, gallery, testimonials
- Site settings (phone, WhatsApp, address, map link, hours, social links, hero text) that the public site reads dynamically

---

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS v4, Plus Jakarta Sans + Inter via `next/font` |
| Forms | React Hook Form + Zod |
| Database, Auth, Storage | Supabase (Postgres, Row Level Security) |
| Images and video | `sharp` for WebP, `ffmpeg` for compressed MP4 |
| Hosting | Vercel (free tier compatible) |

---

## Getting started

### 1. Prerequisites
- Node.js (current LTS) and npm
- A Supabase account (free plan is enough; free accounts are limited to 2 active projects)

### 2. Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000. With no Supabase keys the site runs on seed data.

Useful checks before deploying:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

### 3. Environment variables

Copy `.env.example` to `.env.local` and fill in the values. **Use the exact variable names written in `.env.example`.**

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<public key>
SUPABASE_SERVICE_ROLE_KEY=<server-only secret key>
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Notes:
- Supabase is moving from the legacy `anon` / `service_role` keys to **publishable** (`sb_publishable_...`) and **secret** (`sb_secret_...`) keys. Legacy keys keep working until you disable them. Either type can be used; paste it into the variable that `.env.example` names.
- The secret / service role key is **server-only**. Never prefix it with `NEXT_PUBLIC_`, never commit it, never paste it into chats or screenshots.
- Restart `npm run dev` after every change to `.env.local`.

### 4. Supabase setup

1. Create a project at supabase.com (note the database password somewhere safe).
2. Open **SQL Editor → New query**, paste the whole of `supabase/schema.sql` and run it.
3. Open a **new** query, paste the whole of `supabase/seed.sql` and run it.
   - Run `schema.sql` first, then `seed.sql`, and **run each only once**. Running `seed.sql` twice creates duplicate rows.
4. In **Table Editor** confirm the data exists (for example 19 vehicles, 5 tours, 6 services).
5. Copy the project URL and API keys into `.env.local` (see above).

See `SETUP-SUPABASE.md` for the click-by-click version.

### 5. Create the first admin user

Admin access needs two things: a login, and a row in the `admin_users` table. Being logged in is not enough.

1. In Supabase go to **Authentication → Users → Add user → Create new user**. Enter an email and password and tick **Auto Confirm User**.
2. Copy that user's **UID**.
3. In **SQL Editor** run:

```sql
insert into public.admin_users (user_id, email)
values ('PASTE-USER-UID-HERE', 'admin@example.com');
```

4. Open `/admin/login` and sign in.

To add another staff member later, repeat the same two steps for that person.

If you see *"this user is not in public.admin_users"*, step 3 has not been done for that user.

---

## Media

Original photos and videos are **not** stored in the repository. They are processed into optimized files that are used by the site.

- Source folder (ignored by git): `Shankar Travels/`
- Output: `public/media/` (WebP up to 1600px plus 480px thumbnails, compressed MP4 with poster images)
- Script: `process-media.mjs`
- Catalogue of every image (category, vehicle, view, orientation, hero flag): `src/data/media-manifest.ts`
- Marketing posters and a separate brand's logo are intentionally excluded from the gallery and hero
- Photos where the exact vehicle model is uncertain are listed in `PHOTOS_NEEDING_REVIEW` inside `media-manifest.ts` and in `TODO.md`. Public pages use a generic label for these until the owner confirms.

Videos load only on click (`preload="none"`) to keep the site fast on mobile data.

---

## Project structure

```
src/
  app/                 Public pages, /admin routes, /api/enquiries
  components/          Header, footer, mobile bar, forms, cards, admin UI
  data/
    seed.ts            Fallback data: contact, packages, vehicles, services
    media-manifest.ts  Photo and video catalogue
    data.ts            Data layer: Supabase first, seed fallback
public/media/          Optimized photos, videos and posters
supabase/
  schema.sql           Tables, Row Level Security, storage policies
  seed.sql             Initial data
SETUP-SUPABASE.md      Beginner Supabase guide
TODO.md                Data the owner still needs to confirm
.env.example           Required environment variables
```

---

## Security model

- Row Level Security is enabled on all tables.
- Public visitors can **only** submit enquiries and read published content.
- Everything else (viewing enquiries, editing vehicles, settings and so on) requires a logged-in user listed in `admin_users`.
- The enquiry API validates input with Zod, uses a honeypot field and rate-limits requests.
- The secret key is used server-side only.
- `.env*` files (except `.env.example`) and the source media folder are git-ignored.

---


## Content and pricing

Real tariffs from the owner (as listed on the site):

| Package | Price |
|---|---|
| Vizag local, Ertiga (6+1) | ₹3,200 (8 hrs / 80 km), ₹3,500 (10 hrs / 100 km), ₹4,200 (12 hrs / 120 km) |
| Vizag local, Dzire (4+1) | ₹2,400 (8 hrs / 80 km), ₹3,000 (10 hrs / 100 km), ₹3,600 (12 hrs / 120 km) |
| Araku 1 day, Dzire | ₹6,500 |
| Araku 1 day, Ertiga | ₹8,500 |
| Araku 2 days / 1 night, Ertiga | ₹10,500 |

Local packages: toll, parking and driver food are extra. Araku packages: toll and parking included, driver food extra.

Prices, vehicles, services and settings can be changed from the admin panel without touching code.

---

## Open items for the owner

See `TODO.md` for the full list. The main ones:
- Confirm what "1 Night Alto Including" means in the 2-day Araku package
- Confirm the second phone number seen on posters (it is **not** published on the site)
- Seat counts for tempo travellers and buses
- Confirm exact models for the photos flagged for review
- Working hours and real customer reviews (the testimonials section stays hidden until at least one review is added)

---

## Out of scope (Advanced package)

Instant dispatch, live GPS tracking, mobile apps, online payments and customer login are not included. They are available as paid add-ons.

---
