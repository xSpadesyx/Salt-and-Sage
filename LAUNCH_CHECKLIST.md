# Salt & Sage Launch Checklist

## Security
- [x] Protect `/admin` with auth (`src/middleware.ts`)
- [ ] Change default admin credentials in `.env.local`
- [ ] Confirm admin route is not indexed

## SEO / Discoverability
- [x] `robots.txt` available
- [x] `sitemap.xml` available
- [x] Favicon route resolves (`/favicon.ico`)
- [x] Page-level metadata for Home / Recipes / Admin / Recipe detail
- [ ] Add social preview image (OG image)

## Functional QA (critical path)
- [ ] Home loads from localhost + tailnet URL
- [ ] Search returns expected recipe results
- [ ] Tag filter works and clears correctly
- [ ] Open recipe detail from list/grid
- [ ] Create recipe from `/admin/new`
- [ ] Edit and delete recipe from `/admin`
- [ ] Toggle featured and verify Home featured section updates

## Content Readiness
- [x] Seed at least 6 recipes
- [x] Mark 2-3 featured recipes
- [ ] Ensure each recipe has image, times, servings, tags

## Ops
- [ ] Keep `npx convex dev` running during edits
- [ ] Keep `npx next dev --port 3001 --hostname 0.0.0.0` running
- [ ] Decide HTTPS strategy for wider sharing (Tailscale Serve / reverse proxy)
