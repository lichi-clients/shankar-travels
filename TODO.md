# Owner Verification & Data Gaps (`TODO.md`)

Items below were identified in the source documents and media files and kept off or clarified on the public website until confirmed by Shankar Travels.

## 1. Contact & Business Info
- [ ] **Secondary phone number (`8114779318`)**: Seen on marketing poster `IMG-20261212-WA0136.jpg`. Kept completely off the website per instructions. Confirm if it should be added as a secondary number or discarded.
- [ ] **Alternate address on posters**: Posters `WA0136` ("Near Ramalayam, P.M. Palem, Visakhapatnam - 530041") and `WA0153`/`WA0155` ("Gandhi Nagar, Madhurawada, Visakhapatnam - 530048") differ slightly from the docx address (`1-56/34/A, Pothinamallayya Palem, Madhurawada, 530041`). Confirm if only the docx address should remain.
- [ ] **Working hours & social media links**: Not present in the docx; left unset (`null`) until provided.

## 2. Package & Fleet Details
- [ ] **Araku 2-Day / 1-Night Ertiga (₹10,500)**: Source docx says `"1 Night Alto Including"` (likely a typo for night stay/halt). Displayed on the site as `"1 night included"`. Confirm exact stay/accommodation/driver-halt inclusions.
- [ ] **Unknown vehicle seat counts & prices**: Vehicles beyond Dzire (`4+1`) and Ertiga (`6+1`) — including Amaze, Baleno, Brezza, Fronx, Grand Vitara, Creta, Kia Carens, Innova Crysta, Scorpio-N, XUV700, Fortuner, BMW, Audi, Thar, Tempo Travellers, Urbania, and AC Tourist Buses — have no seat counts or fixed rates in the docx. Currently shown as `"Call for fare"` with seat counts omitted (`null`).
- [ ] **Testimonials / Customer reviews**: None provided yet. The public testimonials section stays hidden until at least one real review is added in the admin panel.

## 3. Media Items Flagged in `src/data/media-manifest.ts`
- [ ] **Separate self-driving brand (`WA0157`, `WA0155`)**: Shows `"SC Shankar Luxury Self Driving Cars"`. Excluded from the main gallery.
- [ ] **Third-party decals on Tempo Traveller photos (excluded from public site)**: `WA0033` & `WA0038` show `"SRI SAI DURGA"` / `"KS TRAVELS"` seat covers; `WA0034` shows `"SLG TRAVELS"` side decal. All three are excluded from the public gallery and hero. Confirm if they should be replaced or permanently removed.
- [ ] **Unconfirmed vehicle models / plates (shown with generic public labels only)**:
  - `WA0036` & `WA0130`: Shown publicly as `"AC Sedan"` (`AP39WT0976`). Internal note: confirm exact model (Ciaz vs Dzire).
  - `WA0075`, `WA0077`, `WA0093`: Shown publicly as `"Compact Crossover SUV"`. Internal note: confirm model before publishing specific name.
  - `WA0063`, `WA0064`, `WA0065`: Shown publicly as `"Midsize SUV"`. Internal note: confirm model before publishing specific name.
  - `WA0109`: Shown publicly as `"AC Sedan"` (temporary plate `T0225KL1369C`).
  - `WA0134`: Shown publicly as `"MUV Leather Cabin Interior"`. Internal note: confirm Ertiga vs Innova.
  - `WA0159`: Alternate concept logo with supercar background.
