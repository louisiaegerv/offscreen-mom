# OffscreenMom — Implementation Plan

## 0. Goals & Constraints

- **Stack:** Next.js 16+ (App Router), React, TypeScript, Tailwind CSS.
- **Package manager:** `pnpm` for every install.
- **Architecture:** Atomic/component-first. No monolithic page files. Shared UI, data, and logic live in `src/components`, `src/lib`, and `src/hooks`.
- **Backend:** Turso (SQLite) via Drizzle ORM.
- **Auth:** Clerk.
- **File storage:** Cloudflare R2 (S3-compatible SDK).
- **Payments:** Stripe.
- **Email:** Resend.
- **AI / image:** Pollinations.ai for coloring pages; Gemini reserved for future expansion.
- **Keys:** Every secret is a placeholder in `.env.example`; no real keys are committed.

---

## 1. Phase Breakdown

These phases are designed to deliver a working, testable surface early and add complexity incrementally.

### Phase 1 — Foundation & Design System
1. Initialize Next.js project with `pnpm create next-app@latest` (TypeScript, Tailwind, App Router).
2. Initialize `shadcn/ui` with `pnpm dlx shadcn@latest init` for base primitives (button, input, select, sheet, dialog).
3. Configure Tailwind with brand tokens (`porcelain`, `warm-orange`, `sage`, `shadow-grey`) and fonts (Libre Baskerville, Inter).
4. Create atomic folder structure under `src/components/`.
5. Add global layout, header, footer, mobile menu, and SEO wrapper.
6. Create `.env.example` with all placeholder keys.
7. Set up Drizzle ORM + Turso client, migration script, and `drizzle.config.ts`.
8. Add scripts: `db:generate`, `db:migrate`, `db:seed`, `db:studio`.

### Phase 2 — Marketing Surface
1. Build homepage from mockups (`/`).
2. Build `/about`, `/contact`, `/privacy-policy`, `/terms-of-use`, `/affiliate-disclosure`.
3. Implement newsletter signup with Resend (`/api/newsletter/subscribe`).
4. Add cookie-consent banner and affiliate disclosure components.

### Phase 3 — Blog (Turso + MDX)
1. `posts` table schema.
2. `/blog` index and `/blog/[slug]` post pages.
3. `next-mdx-remote` renderer with a custom component map.
4. Shortcode parser for `[[callout]]`, `[[product]]`, `[[affiliate]]`, `[[gallery]]`.
5. SEO metadata and JSON-LD article schema per post.

### Phase 4 — Activity Generator
1. Create `activities` table and seed with 10 curated activities.
2. Client-side filter page at `/tools/activity`.
3. Filter UI: age pills, materials dropdown, location toggle, time dropdown.
4. Result card: tag, title, italic quote, steps, affiliate link, placeholder image.
5. Safety disclaimer modal.

### Phase 5 — Shop
1. `products` table and seed with sample products.
2. `/shop` grid and `/shop/[slug]` detail pages.
3. Cart state (client-side `useCart` hook backed by `localStorage`).
4. Stripe Checkout API route for one-time digital products.
5. Webhook handler to mark orders complete and unlock download links.

### Phase 6 — Coloring Page Creator
1. Dropdown-only prompt builder at `/tools/coloring`.
2. Hidden system prompt and prompt assembler.
3. `/api/coloring/generate` route:
   - Rate limit (1 per 10 seconds per IP/user).
   - Free tier check (3/day per IP/user).
   - Pollinations.ai call.
   - Stream result to R2.
   - Save `coloring_jobs` row with URL and metadata.
4. Async job pattern (`job_id` + polling) to avoid Vercel timeout.
5. Result gallery and print/download buttons.

### Phase 7 — Auth, Admin & Subscriptions
1. Clerk integration (`@clerk/nextjs`).
2. Admin role guard (`isAdmin` helper) for `/admin/*`.
3. Admin dashboard:
   - `/admin/blog` list/create/edit with `react-simplemde-editor`.
   - `/admin/shop` list/create/edit product form with image upload to R2.
4. User accounts and saved coloring-page library.
5. Stripe Billing subscription setup for Premium / Family plans.

### Phase 8 — Monetization Polish
1. AdSense placeholder component and script injection.
2. Amazon affiliate link helper (`appendAffiliateTag`).
3. Resend email sequences (freebie delivery, tips, shop promo).
4. Downloadable lead-magnet PDF delivery.

---

## 2. Project Structure

```
offscreen-mom/
├── .env.example
├── .env.local
├── drizzle.config.ts
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── content/
│   └── pages/                 # Static marketing MDX (optional)
├── public/
│   ├── images/
│   └── fonts/
├── scripts/
│   └── seed.ts                # Seed activities, products, posts
├── src/
│   ├── app/
│   │   ├── (marketing)/
│   │   │   ├── page.tsx       # Homepage
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   └── legal/
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   ├── shop/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   ├── tools/
│   │   │   ├── page.tsx
│   │   │   ├── activity/
│   │   │   └── coloring/
│   │   ├── admin/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── blog/
│   │   │   └── shop/
│   │   ├── api/
│   │   │   ├── coloring/
│   │   │   │   └── generate/route.ts
│   │   │   │   └── status/[id]/route.ts
│   │   │   ├── newsletter/
│   │   │   │   └── subscribe/route.ts
│   │   │   ├── checkout/route.ts
│   │   │   └── webhooks/stripe/route.ts
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── atoms/             # Button, Input, Select, Pill, Icon, Logo, Heading, Prose
│   │   ├── molecules/         # NavLink, MobileMenu, ProductCard, PostCard, FeatureItem,
│   │   │                      # ToolCard, NewsletterForm, AffiliateDisclosure, CookieConsent
│   │   ├── organisms/         # Header, Footer, Hero, FeaturesGrid, ToolsShowcase,
│   │   │                      # ShopShowcase, BlogShowcase, NewsletterBanner,
│   │   │                      # ActivityFilter, ActivityResult, ColoringForm, ColoringResult,
│   │   │                      # ProductDetail, CartDrawer, AdminBlogForm, AdminProductForm
│   │   └── templates/         # MarketingLayout, ToolLayout, AdminLayout
│   ├── hooks/
│   │   ├── useCart.ts
│   │   ├── useActivityFilter.ts
│   │   └── useColoringJob.ts
│   ├── lib/
│   │   ├── db/
│   │   │   ├── index.ts
│   │   │   ├── schema.ts
│   │   │   └── queries/
│   │   │       ├── posts.ts
│   │   │       ├── products.ts
│   │   │       ├── activities.ts
│   │   │       └── coloringJobs.ts
│   │   ├── mdx/
│   │   │   ├── render.tsx
│   │   │   ├── components.tsx
│   │   │   └── shortcodes.ts
│   │   ├── ai/
│   │   │   ├── pollinations.ts
│   │   │   ├── promptBuilder.ts
│   │   │   └── safety.ts
│   │   ├── auth/
│   │   │   └── admin.ts
│   │   ├── payments/
│   │   │   └── stripe.ts
│   │   ├── storage/
│   │   │   └── r2.ts
│   │   ├── email/
│   │   │   └── resend.ts
│   │   ├── utils/
│   │   │   ├── cn.ts
│   │   │   ├── formatCurrency.ts
│   │   │   └── rateLimit.ts
│   │   └── constants/
│   │       ├── site.ts
│   │       ├── activities.ts
│   │       └── coloringOptions.ts
│   ├── types/
│   │   └── index.ts
│   └── styles/
│       └── fonts.ts
└── tests/
    ├── e2e/
    └── unit/
```

---

## 3. Tech Stack & Key Dependencies

```bash
# Core
pnpm add next react react-dom typescript @types/react @types/node

# Styling & UI
pnpm add tailwindcss postcss autoprefixer class-variance-authority clsx tailwind-merge lucide-react
pnpm dlx shadcn@latest add button input select textarea sheet dialog label badge card

# Database
pnpm add drizzle-orm @libsql/client
pnpm add -D drizzle-kit

# Auth
pnpm add @clerk/nextjs

# Payments
pnpm add stripe

# Storage
pnpm add @aws-sdk/client-s3

# Email
pnpm add resend

# MDX
pnpm add next-mdx-remote
pnpm add -D @types/mdx

# Admin editor
pnpm add react-simplemde-editor easymde
pnpm add -D @types/easymde

# Validation / utilities
pnpm add zod
```

---

## 4. Database Schema (Drizzle / SQLite)

```ts
// src/lib/db/schema.ts

export const posts = sqliteTable("posts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt"),
  mdxContent: text("mdx_content").notNull(),
  featuredImage: text("featured_image"),
  metaTitle: text("meta_title"),
  metaDescription: text("meta_description"),
  status: text("status").notNull().default("draft"), // draft | published
  publishedAt: integer("published_at", { mode: "timestamp" }),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const products = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  priceCents: integer("price_cents").notNull(),
  imageUrl: text("image_url"),
  downloadUrl: text("download_url"),
  affiliateUrl: text("affiliate_url"),
  type: text("type").notNull().default("digital"), // digital | physical
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const activities = sqliteTable("activities", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  quote: text("quote"),
  ages: text("ages", { mode: "json" }).$type<string[]>().notNull(),
  location: text("location").notNull(), // indoor | outdoor | both
  time: text("time").notNull(),
  materials: text("materials", { mode: "json" }).$type<string[]>().notNull(),
  steps: text("steps", { mode: "json" }).$type<string[]>().notNull(),
  affiliateLink: text("affiliate_link"),
  image: text("image"),
});

export const subscribers = sqliteTable("subscribers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  source: text("source").default("footer"),
  confirmedAt: integer("confirmed_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const coloringJobs = sqliteTable("coloring_jobs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: text("user_id"),
  ip: text("ip"),
  prompt: text("prompt").notNull(),
  imageUrl: text("image_url"),
  status: text("status").notNull().default("pending"), // pending | complete | failed
  error: text("error"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const usageTracking = sqliteTable("usage_tracking", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  key: text("key").notNull().unique(), // ip or userId
  freeGenerationsToday: integer("free_generations_today").notNull().default(0),
  lastReset: integer("last_reset", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const orders = sqliteTable("orders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull(),
  stripeCheckoutSessionId: text("stripe_checkout_session_id").notNull().unique(),
  status: text("status").notNull().default("pending"),
  totalCents: integer("total_cents").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const orderItems = sqliteTable("order_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  orderId: integer("order_id").notNull().references(() => orders.id),
  productId: integer("product_id").notNull().references(() => products.id),
  priceCents: integer("price_cents").notNull(),
});
```

---

## 5. Component Inventory

### Atoms
- `Button` — primary/secondary/ghost variants, loading state.
- `Input`, `Select`, `Textarea` — form primitives.
- `Pill` — age tags, filters.
- `Icon` — Lucide wrapper with consistent stroke.
- `Logo` — SVG/text logo.
- `Heading` — h1/h2/h3 with serif/sans variants.
- `Prose` — tailwind typography wrapper for MDX.

### Molecules
- `NavLink` — active-state aware link.
- `MobileMenu` — sheet-based menu.
- `ProductCard` — image, title, price, CTA.
- `PostCard` — image, title, excerpt, date.
- `FeatureItem` — icon + title + description.
- `ToolCard` — large CTA card for tools.
- `NewsletterForm` — email + submit with validation.
- `AffiliateDisclosure` — small disclosure block.
- `CookieConsent` — banner + dismiss.

### Organisms
- `Header` — nav + cart icon + mobile toggle.
- `Footer` — links, social icons, newsletter.
- `Hero` — headline, subhead, CTAs, lead-magnet image.
- `FeaturesGrid` — 4-column feature list.
- `ToolsShowcase` — coloring + activity cards.
- `ShopShowcase` — product carousel/grid.
- `BlogShowcase` — recent posts grid.
- `NewsletterBanner` — full-width signup section.
- `ActivityFilter` — filter controls.
- `ActivityResult` — matched activity card.
- `ColoringForm` — dropdown prompt builder.
- `ColoringResult` — generated image + actions.
- `ProductDetail` — image gallery, price, add-to-cart.
- `CartDrawer` — cart summary + checkout.
- `AdminBlogForm` — MDX editor + metadata fields.
- `AdminProductForm` — product fields + R2 image upload.

### Templates
- `MarketingLayout` — header/footer wrapper.
- `ToolLayout` — centered tool page wrapper.
- `AdminLayout` — sidebar + auth guard.

---

## 6. API Routes

| Method | Route | Purpose |
|---|---|---|
| `POST` | `/api/newsletter/subscribe` | Validate email, insert subscriber, send Resend welcome. |
| `POST` | `/api/coloring/generate` | Validate quota, assemble prompt, queue Pollinations job, return `job_id`. |
| `GET` | `/api/coloring/status/[id]` | Poll job status / return `image_url`. |
| `POST` | `/api/checkout` | Create Stripe Checkout session for cart items. |
| `POST` | `/api/webhooks/stripe` | Handle `checkout.session.completed`, fulfill digital orders. |
| `GET/POST/PUT/DELETE` | `/api/admin/posts` | CRUD for blog posts (admin-only). |
| `GET/POST/PUT/DELETE` | `/api/admin/products` | CRUD for products (admin-only). |

---

## 7. Environment Variables

Create `.env.example` with placeholders only. The real `.env.local` is never committed.

```bash
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Turso
TURSO_DATABASE_URL=libsql://your-db.turso.io
TURSO_AUTH_TOKEN=your_turso_token

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_ADMIN_EMAIL=admin@example.com

# Stripe
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ID_PREMIUM=price_...
STRIPE_PRICE_ID_FAMILY=price_...

# Cloudflare R2
R2_ENDPOINT=https://<account>.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=...
R2_SECRET_ACCESS_KEY=...
R2_BUCKET_NAME=offscreenmom
NEXT_PUBLIC_R2_PUBLIC_URL=https://pub-<hash>.r2.dev

# Resend
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=hello@offscreenmom.com

# AI
POLLINATIONS_API_URL=https://image.pollinations.ai/prompt/
GEMINI_API_KEY=...
```

---

## 8. Seed Data Plan

`scripts/seed.ts` will insert:

- **10 curated activities** with realistic titles, quotes, age tags, materials, steps, and affiliate links.
- **3 sample products:** Scavenger Hunt Bundle ($4.99), Calm Down Corner Kit ($5.99), Daily Routine Charts ($3.99).
- **3 sample blog posts** with MDX shortcode examples (`[[callout]]`, `[[product id="1"]]`).
- **Homepage content** hardcoded in components, no DB needed.

---

## 9. Key Implementation Patterns

1. **Server Components by default.** Use `'use client'` only for interactivity (filters, cart, forms, polling).
2. **Data access through `src/lib/db/queries`.* No raw SQL in pages/components.
3. **Shortcodes** parsed with regex before passing to `next-mdx-remote`.
4. **Coloring page generation** returns a `job_id` immediately; a lightweight polling hook (`useColoringJob`) checks `/api/coloring/status/[id]`.
5. **Rate limiting** for free tier uses the `usage_tracking` table keyed by IP or Clerk `userId`.
6. **R2 uploads** happen server-side in API routes; public URL stored in DB.
7. **Admin guards** check `auth().sessionClaims.metadata.role === 'admin'` or match `NEXT_PUBLIC_CLERK_ADMIN_EMAIL`.

---

## 10. Quality & Deployment

- **Lint/Format:** ESLint + Prettier configured.
- **Type safety:** `strict: true` in `tsconfig.json`.
- **Tests:** Vitest for utilities; Playwright for homepage, activity generator, and checkout happy path.
- **Deploy target:** Vercel Hobby.
- **Local Stripe webhooks:** `stripe listen --forward-to localhost:3000/api/webhooks/stripe`.

---

## 11. Open Decisions to Confirm

- Should Phase 1 include the full admin dashboard, or can it start with seed data + direct DB edits and add admin UI in Phase 7?
- Are there existing product / lead-magnet image assets, or should the plan use placeholder images until Nadia provides final assets?
