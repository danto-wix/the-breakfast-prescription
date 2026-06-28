# The Breakfast Prescription

> A dietitian-run cafe where the menu is your meal plan.

A Melbourne café staffed by registered dietitians who turn your nutrition consult into actual breakfasts you eat on site for a month. Glucose-friendly pancakes that taste like real pancakes are the house miracle.

**Live →** [my-diet-breakfast.com](https://www.my-diet-breakfast.com)

![Hero — annotated plate](docs/screenshots/hero.png)

The hero photo is annotated like a medical illustration: each ingredient labelled in handwritten marker, a lupin-chartreuse glucose curve traced across the plate, the brand argument visible in a single image. *The menu **is** the meal plan.*

---

## What's inside

A seven-page site built as a Wix Headless project with Astro SSR.

| Page | Purpose |
|---|---|
| `/` | Hero, marquee of today's plates, three-step method, poster macros, tasting carousel, glucose timeline, dietitian grid, case notes, CTA |
| `/program` | The consult-to-cafe model, founder story block, what you take home |
| `/menu` | 8 dishes with flip cards — photo on the front, clinical breakdown on the back |
| `/team` | 4 registered dietitians with credentials, focus areas, bios |
| `/book` | Slot picker pulled live from Wix Bookings, form submission lands as a Wix CRM contact |
| `/faq` | 6 honest answers about cost, referrals, dietary needs |
| `/visit` | Hours, address, contact, Leaflet map, what to expect on day one |

### Screenshots

| Menu — flip cards | Team |
|:---:|:---:|
| ![](docs/screenshots/menu.png) | ![](docs/screenshots/team.png) |

| Book a consult | Mobile |
|:---:|:---:|
| ![](docs/screenshots/book.png) | <img src="docs/screenshots/mobile-home.png" width="280" /> |

---

## The design

**Direction — "The Annotated Plate"**

The brief asks for sunny clinical-editorial. The shipped design picks one bold gesture (the annotated hero — a real plate diagrammed like a medical illustration) and keeps everything around it disciplined.

| Token | Value | Role |
|---|---|---|
| `--color-paper` | `#EFEAD9` | Warm ochre clinical card-stock |
| `--color-ink` | `#0C140E` | Nearly-black ink |
| `--color-rule` | `#1F291F` | Hairline rules between sections |
| `--color-accent` | `#C4D454` | Lupin chartreuse — the actual ingredient colour, used for the glucose curve and the brand-thesis word "warm" |
| `--color-rx` | `#B4391B` | Brick — used sparingly for emphasis, error states, and dietitian signatures |

**Type system**

- **Outfit** — display + body. Tight tracking on headlines.
- **JetBrains Mono** — every clinical number (macros, hours, prices) for tabular-figure legibility.
- **Caveat** — handwritten, used *only* for the three hero ingredient callouts and dietitian signatures on case-note testimonials.

**Signature device**

Every menu card flips on hover/tap to reveal a clinical-printout back face with macros and a dietitian note. The hero rephrases the same gesture at full-bleed: photo + traced glucose curve + hand-drawn ingredient annotations.

---

## Tech stack

- **[Astro 5](https://astro.build)** — SSR via `@wix/astro` adapter, output: server
- **[Tailwind CSS v4](https://tailwindcss.com)** — single-pass design tokens via `@theme`
- **[@wix/sdk](https://dev.wix.com/docs/sdk)** — Wix Headless platform integration
  - `@wix/bookings` — live slot availability when a service is configured
  - `@wix/crm` — every form submission stored as a Wix Contact (real-time, no app install needed)
  - `@wix/data` — runtime CMS reads with silent fallback to static TS arrays
  - `@wix/redirects` — Wix Bookings checkout flow
- **[Leaflet](https://leafletjs.com)** — raster-tile OSM map on `/visit` (no WebGL)

### Performance

Mobile Lighthouse: **96** (local simulate). PSI mobile: **89–92** depending on cache state.

Wins applied:
- Hero image self-hosted as a 5-step AVIF responsive ladder (`/public/hero/9am-anchor-{360,480,720,900,1200}.avif`) — 13 KB on mobile
- LCP image preloaded with matching `imagesrcset` + `imagesizes`
- All Unsplash images served via `srcset` at 280–640w (vs default 1200w) — see `src/lib/unsplash.ts`
- Outfit + JetBrains Mono + Caveat bundled into a single Google Fonts request, loaded non-blocking via the `media="print" onload` trick
- CSS inlined into the HTML head (`inlineStylesheets: 'always'`)
- Material Symbols icon font replaced with inline SVG
- `@astrojs/react` integration removed (no React components in this build)

---

## Local development

```bash
# 1. Clone and install
git clone https://github.com/danto-wix/the-breakfast-prescription.git
cd the-breakfast-prescription
npm install

# 2. Configure the Wix client ID
cp .env.example .env.local
# Then open .env.local and paste your WIX_CLIENT_ID
# (find it in the Wix dashboard under Settings → Headless Settings → OAuth apps)

# 3. Run the dev server
npm run dev
# Site → http://localhost:4321
```

If you don't have a Wix project yet:

```bash
npx @wix/create-new headless init --site-template scheduler --business-name "Your name"
```

That scaffolds the same structure and creates a fresh Wix Headless project linked to your account.

### Deploy

```bash
npx wix build      # build the Astro app
npx wix release    # publishes to your wix-site-host.com URL
```

---

## Project structure

```
src/
├── pages/
│   ├── index.astro          # Home — hero, marquee, method, macros, carousel
│   ├── program.astro        # How it works
│   ├── menu.astro           # 8 dishes with flip cards
│   ├── team.astro           # Dietitians
│   ├── book.astro           # Consult booking (Wix Bookings + CRM)
│   ├── faq.astro            # Questions
│   ├── visit.astro          # Hours + map
│   └── api/
│       └── create-booking.ts # POST endpoint that captures to Wix CRM
├── components/site/
│   ├── SiteNavbar.astro
│   ├── SiteFooter.astro
│   ├── MobileBookBar.astro
│   ├── NutritionFlipCard.astro  # The signature flip card
│   ├── GlucoseCurve.astro        # SVG curve (flat / spike variants)
│   ├── Marquee.astro             # "Today on the pass" ticker
│   ├── HowItWorksSteps.astro     # Roman-numeral I·II·III
│   ├── RxEyebrow.astro           # Section eyebrow with hairline rule
│   ├── CtaBand.astro             # Reusable CTA
│   └── Icon.astro                # Inline SVG icon set
├── lib/
│   ├── wix-bookings.ts       # Service + slot availability + checkout redirect
│   ├── wix-crm.ts            # Form-submission capture (contextual + OAuth fallback)
│   ├── wix-cms.ts            # @wix/data read helper with static fallback
│   ├── content.ts            # High-level getDishes / getDietitians / getTestimonials
│   └── unsplash.ts           # Responsive Unsplash URL builder
├── data/                     # Static fallback content (dishes, dietitians, testimonials, faq)
├── styles/global.css         # Tailwind tokens + utilities + flip-card primitives
└── layouts/Layout.astro      # HTML shell + font preload + LCP image preload
scripts/
└── seed-cms.mjs              # One-shot Wix CMS collection creator + seeder
public/
├── hero/                     # Self-hosted hero AVIFs (360–1200w)
└── flip-cards.js             # Touch/keyboard handler for flip cards
```

---

## Spec

Built against HEADLESS DAY spec-0285 — "The Breakfast Prescription". Acceptance criteria:

- [x] Program page explaining the consult-to-café model
- [x] Sample menu with nutrition annotations for 8 dishes
- [x] Consultation booking form
- [x] Dietitian team page with credentials
- [x] Mobile-first responsive design
- [x] **Bonus** — expandable nutrition cards that flip from dish photo to macro breakdown

---

## License

The code is open. Photography is from Unsplash (free to use, no attribution required), self-hosted in `public/hero/`. Dish names, dietitian names, and case-note quotes are illustrative — created for this brief, not real people.
