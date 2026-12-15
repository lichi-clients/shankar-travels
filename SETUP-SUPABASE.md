# Supabase Setup Guide (Beginner Step-by-Step)

Follow these steps to connect **Shankar Travels** to a free Supabase database and storage bucket. Until you do this, the website works automatically using built-in local seed data.

---

## Step 1: Create a Supabase Project
1. Go to [https://supabase.com](https://supabase.com) and sign in (or create a free account).
2. Click **New project**.
3. Pick your Organization, enter a project name (for example `shankar-travels`), choose a strong **Database Password** (save it somewhere safe), and select the closest region (e.g., **Mumbai / ap-south-1**).
4. Click **Create new project** and wait 1–2 minutes until the dashboard is ready.

---

## Step 2: Run `schema.sql` and `seed.sql`
1. In the left sidebar of your Supabase project, click **SQL Editor**.
2. Click **+ New query**.
3. Open `supabase/schema.sql` from this project, copy **all** its text, paste it into the SQL Editor, and click **Run** (bottom-right). You should see `Success. No rows returned`.
4. Click **+ New query** again.
5. Open `supabase/seed.sql` from this project, copy **all** its text, paste it into the SQL Editor, and click **Run**.
6. Click **Table Editor** in the left sidebar to confirm your tables (`site_settings`, `vehicles`, `tours`, `services`, `gallery_items`, `enquiries`, `drivers`, `testimonials`, `admin_users`) exist and are pre-filled (19 vehicles, 5 tours, 6 services, 127 gallery photos/videos).

---

## Step 3: Copy Your API Keys
1. In the left sidebar, click **Project Settings** (gear icon at the bottom) → **API** (or **Data API** / **API Keys**).
2. Copy these values:
   - **Project URL** (looks like `https://abcdefghijkl.supabase.co`)
   - **`anon` `public` key** (safe for browser/public use)
   - **`service_role` key** (optional, server-only secret — keep private!)

---

## Step 4: Paste Keys into `.env.local`
Open `.env.local` in the root folder of this project and fill in your copied values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-secret-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Security rule:** Never put `SUPABASE_SERVICE_ROLE_KEY` in any `NEXT_PUBLIC_` variable or client-side file, and never commit `.env.local` to git (it is already ignored by `.gitignore`).

Restart your Next.js dev server (`Ctrl+C`, then `npm run dev`) so it picks up `.env.local`.

---

## Step 5: Create the First Admin User
1. In your Supabase Dashboard, click **Authentication** in the left sidebar → **Users**.
2. Click **Add user** (green button) → **Create new user**.
3. Enter the owner's email (for example `shankar@shankartravels.in`) and choose a strong password.
4. Keep **Auto Confirm User** checked, then click **Create user**.

---

## Step 6: Mark That User as Admin (Exact SQL)
1. Go back to **SQL Editor** in the left sidebar → **+ New query**.
2. Paste this exact SQL (just replace `'shankar@shankartravels.in'` with the email you created in Step 5):

```sql
INSERT INTO public.admin_users (user_id, email)
SELECT id, email
FROM auth.users
WHERE email = 'shankar@shankartravels.in'
ON CONFLICT (user_id) DO NOTHING;
```

3. Click **Run**. You should see `Success` — that user now has admin access via Row Level Security (`public.is_admin()`).

---

## Step 7: Log In for the First Time & Verify
1. Open [http://localhost:3000/api/health](http://localhost:3000/api/health) in your browser:
   - Confirm `"mode": "supabase"`, `"supabaseConnected": true`, and `"counts": { "site_settings": 1, "vehicles": 19, "tours": 5, "services": 6, "gallery_items": 127 }`.
2. Open [http://localhost:3000/admin/login](http://localhost:3000/admin/login) and sign in with the email and password from Step 5.
   - You will land on the `/admin` Dashboard.
3. Submit a test enquiry from [http://localhost:3000/book](http://localhost:3000/book) and refresh `/admin/enquiries` to confirm it appears with status `New`.
