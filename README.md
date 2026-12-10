# Maison Ember — Upscale Indian Live-Fire Restaurant

Next.js 14 (App Router, strict TypeScript), Tailwind CSS, Framer Motion, `next-intl` (`/en` and `/hi`), and Resend booking email support.

---

## Placeholders You Need to Replace (`// REPLACE`)

Before going live, search for `// REPLACE` across the repository and update these files:

### 1. Business Details — `config/site.ts`
- `city` & `cityHi`: Replace `[CITY]` and `[शहर]`
- `address` & `addressHi`: Replace `[FULL ADDRESS]` and `[पूरा पता]`
- `phone`: Replace `[+91XXXXXXXXXX]`
- `whatsappNumber`: Replace `[+91XXXXXXXXXX]` (country code + digits for `wa.me`)
- `email`: Replace `[EMAIL]`
- `chefName` & `chefNameHi`: Replace `[CHEF NAME]` and `[शेफ का नाम]`
- `fssaiNumber`: Replace `[FSSAI NUMBER]`
- `hours`: Update `lunch`, `dinner`, `closedDay`, `closedDayHi` if different
- `parking`: Update `en` and `hi` valet/parking text
- `links`: Replace placeholder URLs for `zomato`, `swiggy`, `instagram`, `googleMaps`, `googleMapsEmbed`, `googleReviews`
- `bookingWidgets`: Set `providerLabel` and `embedUrl` for Dineout / EazyDiner / Zomato if embedding an external widget

### 2. Typed Content Files — `content/`
- `content/menu.ts`: Verify placeholder INR prices (`price`, `priceOptions`, and `THALI_AND_TASTING` prices)
- `content/festival-banner.ts`: Update `active`, `title`, `titleHi`, `text`, `textHi`, `startDate`, `endDate` for Diwali, Holi, Eid, Navratri, Christmas, or New Year
- `content/story.ts`: Replace `[HOMETOWN]`, `[TRAINING YEARS / CITY]`, `[REGIONS VISITED]`, and `[YEAR OPENED]` in `CHEF_JOURNEY`
- `content/experience.ts`: Replace seat/table capacities and `GHAZAL_NIGHTS` schedule (`// REPLACE`)
- `content/events.ts`: Replace room capacities in `EVENT_SPACES` (`// REPLACE`)
- `content/reviews.ts`: Replace `[GUEST NAME 1..4]` and placeholder Google review quotes
- `content/press.ts`: Replace `[AWARD TITLE]`, `[AWARDING BODY]`, `[PUBLICATION]`, `[FEATURE HEADLINE]`, quotes, and `[YEAR]`

### 3. Media Assets — `public/`
- `public/images/`: Replace placeholder images (`hero-poster.jpg`, `butter-chicken.jpg`, `dal-makhani.jpg`, `galouti-kebab.jpg`, `tandoor-fire.jpg`, `dining-room.jpg`, `chef-portrait.jpg`, `spices-sourcing.jpg`, `private-salon.jpg`, `drinks-cellar.jpg`) keeping the same descriptive filenames, or update paths in `content/`.
- Optional desktop hero video: Add `public/video/tandoor-loop.mp4` (`< 2 MB`, muted loop). It loads only after page load on desktop and is skipped on mobile, `prefers-reduced-motion`, or `Save-Data`.

---

## Environment Variables

Copy `.env.example` to `.env.local`:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes (prod) | Canonical domain used for SEO metadata, JSON-LD, `sitemap.xml`, and `robots.txt` |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Optional | Set to `"true"` only when ready for Google indexing; otherwise `noindex` and `Disallow: /` |
| `RESEND_API_KEY` | Optional | Resend API key used by `POST /api/book` and `POST /api/enquiry`. If missing, logs to console |
| `BOOKING_FROM_EMAIL` | Optional | Verified sender address for Resend |
| `BOOKING_TO_EMAIL` | Optional | Destination restaurant inbox for booking and enquiry emails (defaults to `siteConfig.email`) |

---

## Running Locally & Deploying

```bash
npm install
npm run dev
```

Open `http://localhost:3000/en` (English) or `http://localhost:3000/hi` (Hindi).

Production check:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Deploy directly to Vercel by importing the repository and setting the environment variables above.
