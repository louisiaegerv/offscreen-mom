Here is the extracted context from the PDF, reorganized for your new Next.js stack.

---

## Site Identity & Mission

**Name:** OffscreenMom  
**Tagline:** "Less screen. More Real Life."  
**Founder:** Nadia — a twin mom building this during nap time.  
**Core Promise:** Real-life resources for intentional, screen-free moments. Printables, activities, and tools to help parents connect, create, and make memories that matter.

---

## Target Audience

| Segment | Details |
|---|---|
| **Primary** | Parents (especially moms) of young children who feel overwhelmed by screen-time battles |
| **Specific niche** | Twin moms, ADHD moms, parents of toddlers and early elementary kids (ages 0–12) |
| **Pain point** | "Parents who are tired of searching Pinterest for activity ideas and still coming up empty" |
| **Emotional need** | Guilt relief, simplicity, and "done-for-you" resources from a peer who understands |

---

## Pain Points Addressed

1. **Decision fatigue** — Parents spend too much time searching for activities instead of doing them.
2. **Screen-time guilt** — Kids are on devices too much; parents want intentional alternatives but lack ideas.
3. **Pinterest overwhelm** — Endless scrolling with no actionable outcome.
4. **Need for connection** — Parents want to build memories, not just occupy time.
5. **Safety concerns** — Any AI-generated content for kids must be child-safe, curated, and moderated.

---

## Goals & Success Metrics

- **Engagement**: High time-on-page for the Activity Generator (strong AdSense performance).
- **Conversion**: Blog reader → email subscriber → shop customer → premium tool subscriber.
- **Retention**: Recurring revenue via premium coloring page subscriptions.
- **Trust**: E-E-A-T signals (Experience, Expertise, Authoritativeness, Trust) through Nadia's personal founder story and editorial oversight.

---

## Features (Mapped to New Stack)

### 1. Blog
- **Content**: Screen-free parenting tips, seasonal activities, ADHD/twin-specific content.
- **SEO**: Meta titles, descriptions, schema markup, keyword targeting per post.
- **Images**: Pexels (free license) or AI-generated with commercial rights.
- **Compliance**: Affiliate disclosure on every page, AI-assistance disclosure at post bottom.
- **Monetization**: AdSense units, Amazon affiliate links embedded in content.

### 2. Activity Generator
- **How it works**: Client-side filter of a curated JS array (no server/AI call). Parent selects age + materials + location + time → instant match in <100ms.
- **Database**: 10 curated activities (expandable to 30+). Each activity contains: age tags, location, time, materials, title, italic quote, steps, meta pills, affiliate link, image filename.
- **UI**: Age pills (0–1, 1–3, 3–5, 5–8, 8–12), materials dropdown, location toggle (Indoor/Outdoor/Both), time dropdown, "Find Activities" button.
- **Result card**: Tag pill + serif title + italic quote + steps with teal left border + teal check icons + affiliate link + activity photo (or placeholder).
- **Safety**: Disclaimer popup for safety information.
- **Mobile**: Stacked layout, auto-scroll to result on button click.
- **Monetization**: AdSense unit below result, self-promo banners for freebie/shop.

### 3. Coloring Page Creator
- **How it works**: Structured dropdown form → assembles prompt → API call to image generation service → returns coloring page.
- **Input fields** (no free text — safety first):
  - Category: Animals, Dinosaurs, Unicorns & Fantasy, Vehicles, Food & Kitchen, Seasons, Cozy Spaces, Screen-Free Life
  - Character/Subject: Pre-approved list per category (curated by Nadia)
  - Color/Characteristics: Purple, Blue, Pink, Orange, Rainbow, None
  - Accessories: Wearing glasses, With a hat, Holding flowers, Smiling, Sleeping
  - Background: At the beach, In the jungle, In space, In a cozy room, No background
- **Safety layers**:
  1. Dropdown-only input (no free text)
  2. Pre-approved subject lists (Nadia-curated)
  3. Hidden system prompt enforcing child-safe coloring page style
  4. AI provider content moderation (automatic)
  5. Auto-rejection + regeneration if flagged
  6. Prompt logging for periodic review
  7. Rate limiting: 1 generation per 10 seconds per IP
  8. Daily spending cap on AI provider dashboard
- **Hidden system prompt**: "Bold clean line drawing coloring page for children ages 2–12. Thick clean outlines. Generous white space inside each shape. Simple rounded shapes. No tiny fiddly details. White background. Black outlines only. Child-safe content only. Friendly, warm, age-appropriate. No violence, no adult themes, no scary imagery."
- **Tiers**:
  - **Free**: 3 images/day, standard categories
  - **Premium ($4.99/mo)**: Unlimited, all categories, save library, child's name on page
  - **Family Plan ($8.99/mo)**: Unlimited, 3 child profiles
- **Downtime protocols**: Friendly message (attempt not counted), email notification + credit for extended outages, immediate API key rotation for security incidents.

### 4. E-Commerce / Shop
- **Products**: Digital activity packs, KDP books, print-on-demand merch.
- **Digital products**: Scavenger Hunt Bundle ($4.99), Calm Down Corner Kit ($5.99), Daily Routine Charts ($3.99).
- **Fulfillment**: Digital = instant download; Physical = Printify auto-fulfillment.
- **Payment**: Stripe (2.9% + $0.30 per transaction).
- **Subscriptions**: Stripe Billing or Lemon Squeezy

### 5. Email Capture / Newsletter
- **Lead magnet**: "30 Screen-Free Activity Ideas" free PDF.
- **Email service**: Resend or ConvertKit
- **Sequence**: Freebie → activity tips → KDP book link → shop promotion.
- **Footer signup**: "Get free printables, tips, and encouragement sent straight to your inbox."

### 6. Affiliate Marketing
- **Program**: Amazon Associates.
- **Links**: Tracking URLs (`?tag=offscreenmom-20`).
- **Requirements**: 3 published posts before applying, affiliate disclosure on every page.
- **Commission**: 1–8% depending on category, 24-hour cookie window.

### 7. AdSense
- **Placement**: Blog posts, generator page, coloring tool page.
- **Revenue**: CPM (per 1,000 impressions) + CPC (per click).
- **Requirements**: 3 published posts, privacy policy, cookie consent, site publicly accessible, indexed for 2–4 weeks.

---

## Brand & Design Standards

| Element | Specification |
|---|---|
| **Primary color** | vibrant yet soft, warm orange `#ffb085` |
| **Secondary color** | muted, earthy dark grayish-green `#8C9A86` |
| **Background** | Porcelain `#FBF9F6` |
| **Text** | Shadow Grey `#2C2523` |
| **Title font** | Libre Baskerville |
| **UI font** | Inter |
| **Icons** | Lucide (stroke-width 2, muted teal) |
| **Hero copy** | "Less screen." (bold) + "More Real Life." (italic) |
| **Trust badge** | Teal shield-check + "Built by a twin mom. For every parent who needs it now." |

---

## Content Already Ready

- **Blog Post 1**: Screen-Free Activities for ADHD Moms
- **Blog Post 2**: Best Activities for Toddler Twins
- **Blog Post 3**: Why I Stopped Searching Pinterest
- **About Page**: Brand story (locked and written)

---

## Revenue Flow (The Full Loop)

1. Parent finds blog post on Google (organic SEO)
2. Reads post → clicks Amazon affiliate link → commission earned
3. AdSense runs on page → impression/click revenue
4. Downloads 30 Activities freebie PDF → joins email list
5. Uses Activity Generator at `/tools` → AdSense unit below result
6. Clicks freebie banner → captured in email list
7. Receives email sequence → KDP book link → royalty earned
8. Returns to shop → buys digital activity pack → Stripe processes
9. Buys merch → Printify fulfills automatically
10. Uses Coloring Page Creator → hits 3-image limit
11. Upgrades to $4.99/month → Stripe recurring subscription
12. Tells another parent → organic growth loop

---

## Current Status & What's Ready

| Asset | Status | File |
|---|---|---|
| Blog posts (3) | Ready to paste | Word docs |
| About page | Locked and written | Word doc |

---

## What Needs to Be Built (Phase 1 → Phase 2)

| Phase | Task |
|---|---|
| **Phase 1** | Homepage (Next.js), blog (Turso + MDX shortcodes), shop (Turso), Activity generator, email capture, legal pages |
| **Phase 2** | Coloring Page Creator (API route + AI provider + safety layers + tier logic), premium subscriptions, user dashboard/library |
| **Phase 3** | AdSense Integration, affiliate links |

---

## Key Constraints for the New Stack

- **Admin is non-technical (Nadia)** — must have a visual dashboard for managing blog posts and products.
- **AI content must be reviewed** — Nadia edits and approves all AI-assisted content before publish.
- **No "tested" claims outside 0–6 month range** — use "curated" instead.
- **Safety first on coloring tool** — dropdown-only input, no free text, full moderation pipeline.
- **Cost-conscious** — free tiers until revenue justifies upgrades.