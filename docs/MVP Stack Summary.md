## OffscreenMom — MVP Stack Summary

### Core Framework
| Layer | Choice | Free Tier |
|---|---|---|
| **Framework** | Next.js 16+ (App Router) + React + TypeScript | — |
| **Styling** | Tailwind CSS | — |
| **Hosting** | Vercel Hobby | 100GB bandwidth, 10s function timeout |
| **Auth** | Clerk | 10,000 MAU |

### Data & Storage
| Layer | Choice | Free Tier | Purpose |
|---|---|---|---|
| **Database** | Turso (SQLite) | 500MB, 1B reads, 10M writes | Blog posts, products, user credits, orders |
| **File Storage** | Cloudflare R2 | 10GB, 1M ops, $0 egress | Coloring page PNGs, printables, blog images |
| **Payments** | Stripe | No monthly fee | Credit packs for image generation |

### AI / LLM (Zero-Cost for MVP)
| Feature | Service | Free Tier | Notes |
|---|---|---|---|
| **Coloring Page Generator** | Pollinations.ai | Unlimited, no API key | Image gen via API route. Upgrade to OpenAI later. |
| **Activity Generator** | Google Gemini 2.5 Flash | 1,500 requests/day | Location + age + items → activity ideas. |

### Content Architecture
| Content Type | Storage | Admin Method |
|---|---|---|
| **Blog Posts** | Turso (`posts` table with `mdx_content` TEXT column) | Custom `/admin/blog` editor |
| **Shop Products** | Turso (`products` table) | Custom `/admin/shop` form |
| **Landing / Marketing** | MDX files in `/content/` repo | Developer-maintained |

### Admin Dashboard (`/admin/*`)
- **Auth guard**: Clerk with `admin` role check.
- **Blog Editor**: `react-simplemde-editor` with a shortcode toolbar.
  - Shortcodes: `[[callout type="tip"]]`, `[[product id="..."]]`, `[[affiliate url="..." title="..." image="..."]]`, `[[gallery images="..."]]`
  - Rendered via `next-mdx-remote` with a custom component map.
- **Product Manager**: Form fields for name, price (cents), description, image upload (direct to R2), Amazon affiliate URL, active toggle.

### Key Implementation Patterns
1. **Blog Rendering**: Fetch MDX string from Turso → run shortcode regex parser → pass to `<MDXRemote components={mdxComponents} />`.
2. **Coloring Page Flow**: User submits prompt → API route calls Pollinations.ai → stream image to R2 → save URL + metadata to Turso → deduct user credit.
3. **Activity Generator Flow**: User submits form (location, ages, items) → API route calls Gemini → return structured text instantly.
4. **Vercel Timeout Mitigation**: For image generation, return a `job_id` immediately and process asynchronously (use `waitUntil` or a polling pattern).

### Email
- **Newsletter**: Resend (3,000 emails/month free).

### Monthly Cost at Launch
**$0** — all core infrastructure runs on free tiers. The only costs are per-transaction Stripe fees once revenue starts.

---

### Migration Path (Post-MVP)
- Swap Pollinations.ai → OpenAI DALL-E for premium coloring page quality.
- Swap Gemini → OpenAI GPT-4o-mini if higher quality activities are needed.
- Migrate blog from Turso to Sanity only if the owner needs drag-and-drop layout blocks or a team of non-technical writers.