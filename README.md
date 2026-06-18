# Portfolio — Sashwat Dhanuka

Editorial personal site: positioning, selected work, and investment writing.
Built content-first so the writing is the centerpiece.

## Stack

- **Next.js 15** (App Router, TypeScript) — pages + future API routes
- **Tailwind CSS v4** — styling via design tokens in `globals.css`
- **Framer Motion** — restrained entrance animations
- **next/font** — Fraunces (serif display) + Inter (sans)
- **lucide-react** — icons

### Deliberately deferred
- **No Python backend** — a portfolio has no server workload to justify it.
  Add a small FastAPI service later *only* if you host a live ML/quant demo.
- **No Supabase yet** — content lives as typed data (`src/lib/*`). Wire
  Supabase when you add something dynamic: a contact form, view counts, or a
  DB-backed admin. `.env.example` is stubbed for that day.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where to edit

| You want to change… | Edit |
| --- | --- |
| Projects on the Work page | `src/lib/projects.ts` |
| Memos on the Writing page | `src/lib/memos.ts` |
| Hero / "Currently" copy | `src/app/page.tsx` |
| About narrative | `src/app/about/page.tsx` |
| Colors / fonts / spacing tokens | `src/app/globals.css` (`@theme`) |
| Nav links | `src/components/site-header.tsx` |
| Footer / social links | `src/components/site-footer.tsx` |

## Adding a memo

For now: add an entry to `src/lib/memos.ts` and set `published: true`.
When you have a few, migrate to MDX files (`/content/memos/*.mdx`) so each memo
is a real long-form page — that's the natural next step.
