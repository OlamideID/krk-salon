# Image slots

Every image downloaded by `scripts/fetch-assets.mjs` (see `public/images/krk/manifest.json`), what it shows, and where it is used. Optimised copies live in `public/images/krk/*.webp`; originals stay in `raw/`.

**Source key**
- **own**: a phone photo taken in or of the salon; this is the salon's real work.
- **stock?**: polished studio imagery that looks like licensed stock. It isn't the salon's own work. Before launch, the client should confirm the licence and whether they want it shown at all.

## Inventory

| File | Source | Size | Orientation | What it shows | Quality |
|---|---|---|---|---|---|
| gallery-01 | own | 720×900 | portrait | Eyebrow threading in progress: thread across the brow, client's eyes closed | Good, small |
| gallery-02 | own | 1440×1800 | portrait | Microblading brow mapping: ruler sticker and white guide outline around both brows | Good. A red mark under the client's left eye; crop it out where possible |
| gallery-03 | own | 1440×1800 | portrait | Freshly shaped, defined brows; client lying back in a black face mask | Good |
| gallery-04 | own | 1440×1800 | portrait | Smiling young client giving a thumbs-up inside the salon | Good, warm |
| gallery-05 | own | 1440×1800 | portrait | Henna design on the back of a hand (large flower motif) | Good |
| gallery-06 | own | 1169×1169 | square | Client in a navy face mask giving a thumbs-up; brows and lashes visible | Good |
| gallery-07 | own | 720×900 | portrait | Close-up of a paisley henna design on a hand, with rings and a bangle | Fair: soft and small |
| gallery-08 | own | 3024×4032 | portrait | Technician threading a reclining client's brows inside the bright, white salon | Very good: the best "inside the salon" shot |
| gallery-09 | own | 3024×4032 | portrait | Storefront: orange KRK banner over the glass door, salon interior visible through it | Good. **The banner lists different phone numbers**: Office (323) 300-8631, Cell (818) 414-7682 |
| gallery-10 | own | 2741×3689 | portrait | Handwritten price board ("KRK Threading Spc #B-11"): threading & sugar, wax, facials, eyelash, permanent tattoo, henna tattoo, ear candling | Legible. **Shows real prices; not used as a photo** (see decisions.md) |
| img-1008345 | stock? | 1400×400 | wide strip | Close-up of groomed brows and natural lashes, brown eyes | Low-res strip; soft when cropped tall |
| img-1008346 | own? | 1400×730 | landscape | LED light-therapy panel over a client's face, wrapped in a towel; heavily darkened (it was a banner background) | Dark, amber cast |
| img-1008348 | own | 4122×1844 | landscape | Henna being piped onto a client's hand | Good |
| img-1008358 | own | 500×500 | square | Client relaxing in a black charcoal sheet mask, in profile | Good but **only 500px** |
| img-1008359 | stock? | 1400×400 | strip (2-up) | Microdermabrasion wand on a client's face; teal gloves | Stock |
| img-1008360 | stock? | 500×500 | square | Microdermabrasion diamond tip on the cheek, close-up | Stock, small |
| img-1008361 | stock? | 1400×400 | strip (2-up) | Microblading/PMU pen and blade on brows | Stock |
| img-1008362 | stock? | 500×500 | square | Gloved hands with a PMU machine at the brow | Stock, small |
| img-1008363 | stock? | 1400×400 | strip (2-up) | Microneedling pen on a client's face (BB Glow style) | Stock |
| img-1008364 | stock? | 500×500 | square | Microneedling pen on the cheek, client in a blue cap | Stock, small |
| img-1011955 | own | 1400×400 | strip (2-up) | Left: brows and lashes close-up. Right: the same charcoal-mask photo as 1008358 | Composite; only the left half is new |
| logo | own | 2874×2894 | square | White octagon badge with a green border: "KRK" and a peacock feather in a green infinity loop, "Threading Salon and Spa", gold flute | Raster with an opaque white octagon. See the logo note |
| favicon.ico | own | 16×16 | — | Site favicon | Too small to reuse |

### Logo note
The logo is a detailed badge: an octagon, a peacock feather, a flute and small serif text. It reads well at 120px and up (preloader, footer, app icon), but at header size (about 40px) the text becomes illegible. Plan: use the full badge in the preloader and footer and for `app/icon.png` / `apple-icon.png`. In the header, use the badge as the glyph next to the "Krk" text wordmark. The opaque white octagon carries its own light ground, so it stays legible in both themes.

## Slot assignments

`fy` is the vertical focal point, rendered as `object-position: 50% <fy×100>%`.

### Hero ring (8, portrait cards)
| Slot | File | fy | Alt |
|---|---|---|---|
| hero-1 | gallery-08 | 0.30 | Technician threading a client's brows in the salon |
| hero-2 | gallery-01 | 0.35 | Eyebrow threading in progress |
| hero-3 | gallery-03 | 0.40 | Freshly shaped brows |
| hero-4 | gallery-04 | 0.30 | Smiling client giving a thumbs-up |
| hero-5 | img-1008358 | 0.40 | Client relaxing in a charcoal sheet mask |
| hero-6 | gallery-02 | 0.35 | Brow mapping before microblading |
| hero-7 | gallery-06 | 0.35 | Happy client after her brow appointment |
| hero-8 | gallery-05 | 0.45 | Henna design on the back of a hand |

### Preloader (4)
pre-1 gallery-08 · pre-2 gallery-01 · pre-3 gallery-04 · pre-4 gallery-06

### Feature card (Gallery panel)
gallery-08 (inside the salon), **not** gallery-09. The storefront banner shows phone numbers that conflict with the site's number; see decisions.md.

### Gallery dashboard (5×2)
1 gallery-01 ✦ · 2 gallery-02 · 3 gallery-03 · 4 gallery-04 ✦ · 5 gallery-05 · 6 gallery-06 · 7 gallery-08 ✦ · 8 gallery-07 · 9 img-1008358 · 10 img-1008348
(✦ = selected cell. gallery-09 and gallery-10 are left out of the dashboard; see decisions.md.)

### Categories triptych
| Card | File | fy | Note |
|---|---|---|---|
| brows | gallery-08 | 0.30 | Tall original; sharp at full height |
| skin | img-1008358 | 0.45 | **Only 500px**: soft at 47rem tall. NEEDS PHOTO (higher-res facial shot) |
| lashes | img-1008345 | 0.70 | 400px-tall strip: very soft when cropped portrait. **NEEDS PHOTO** (real lash lift or extension work) |

`video` for all three: `TODO: client to supply a short clip`.

### Treatment cards (4 per slide)
| Slide | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| threading | gallery-01 | gallery-08 | gallery-03 | img-1011955 (left half) |
| facials | img-1008358 | img-1008346 | img-1008360 (stock?) | img-1008364 (stock?) |
| microblading | gallery-02 | gallery-03 | img-1008362 (stock?) | img-1008361 (stock?) |
| lashes | img-1008345 (stock?) | gallery-06 | **NEEDS PHOTO** (placeholder) | **NEEDS PHOTO** (placeholder) |

### Service pages
threading: gallery-01, gallery-08 · facials: img-1008358, img-1008346 · microdermabrasion: img-1008360 (stock?) · microblading: gallery-02, gallery-03 · bb-glow: img-1008364 (stock?) · lashes: img-1008345, **NEEDS PHOTO** · waxing: **NEEDS PHOTO**

## Missing photos (ask the client)
1. Lash lifts and extensions: before/after, close-up. At least 3.
2. A high-resolution facial photo (the charcoal-mask shot is only 500px).
3. Waxing (any tasteful shot), ear candling.
4. A clean storefront photo with the correct phone number on the sign, if one exists.
