# Salt & Sage Session Snapshot (2026-03-08)

## URLs
- Local: http://localhost:3001
- Tailnet: http://openclaw-wsl.tail4a9802.ts.net:3001

## Restored / implemented
- Home hero styling + added color treatment.
- Seasonal strip added and made dynamic by month.
- Discover tab (`/discover`) with:
  - ingredient-based matching,
  - meal/cuisine discovery,
  - surprise-me random picker.
- Recipes page fixed to render results and filters.
- Recipe detail includes Tips + Alterations stacked vertically.
- Header updated to logo-only in top-left.
- Light/Dark toggle retained.
- Admin auth middleware still enabled for `/admin` routes.

## Data/env notes
- Convex client now forced through provider with fallback URL.
- `.env.local` contains:
  - `NEXT_PUBLIC_CONVEX_URL=http://openclaw-wsl.tail4a9802.ts.net:3210`
  - `NEXT_PUBLIC_SITE_URL=http://openclaw-wsl.tail4a9802.ts.net:3001`
  - admin credentials currently still default (should rotate).

## Operational note
- Site had returned 404/500 due to missing/restored source pieces and env mismatch.
- App rebuilt and now returns 200 on `/`, `/recipes`, `/discover`.
