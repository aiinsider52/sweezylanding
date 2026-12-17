# Light restyle and Ukrainian sections — 17 December 2026

Brief: `~/Desktop/SWEEEZY/site-brief.md`. Built on `night-audit-2026-11-24` (Stripe checkout, SEO fixes), branch `redesign/light-dach`.

The owner asked to extend the existing sweezy.world rather than replace it, then to restyle the whole site in the light direction: calmer, smaller, cleaner. Routes and the home hero video stay. The new content parts are Ukrainian-only and live under `/uk`.

## Light restyle

- Light is the default theme (`lib/theme.ts`, `app/layout.tsx`); dark stays behind the header toggle. Palette in `app/theme.css`: background `#f6f6f3`, white surfaces, text `#111311`, hairlines, one lime `#c7ff05` (`--theme-lime`), soft lime `#f2fbd4`. Every hard-coded `#adff00` / `#b6ff00` now uses `#c7ff05`.
- Type scale is smaller (`app/design-system.css`): page title up to 44 px, section titles up to 28–34 px, cards 20 px; panel radius 14 px, near-flat shadows.
- Header (`SiteHeader.module.css`): one slim fixed bar, 64 px (58 px on phones), translucent with blur. Pages below it get a 64 px top offset from `theme.css`.
- Footer (`SiteFooter.tsx`): short invite row, companion, three link columns, legal row; the giant wordmark, orbit and passport are gone.
- Home (`LandingPage.tsx` + new `home.module.css`): hero video, then countries, UA blocks, app screens, numbers, topics, places + PDF kit, three steps, App Store reviews, community, services, partners, FAQ. Five unused home components were removed and `landing.module.css` was cut to the hero rules.
- Other pages lose their black slabs: legal header, starter kit, jobs, planning (`CorporateHero`) now use soft-lime or raised light panels.

## What changed in content

- `/uk` home: three blocks after "Оберіть свою країну": fresh API guides, tools, events board (add / promote). `/en` and `/de` homes get the same restyle without these blocks.
- Header: "Життя" menu (UA) gains "Покрокові гайди" and "Інструменти"; "Відкривай" gains "Події". Switching language on these UA-only pages goes to that language's home.
- `app/uk/(sweezy)/` route group with its own nested layout (`ua.css`) that maps the section tokens onto the site theme (`--theme-*`), so the pages follow the light/dark toggle.

## New routes

- `/uk/guide` (all API guides by country and category, anchors `#ch`, `#de-housing`…), `/uk/guide/<slug>` (137 guides, ISR 1 h, glossary «Німецькі слова», official sources, "Відкрити в застосунку"). `/uk/guide/<uuid>` 308-redirects to the slug.
- `/uk/tools`, `/uk/tools/letters` (+4 template pages), `/uk/tools/holidays` (+51 canton/Land pages), `/uk/tools/freibetrag`.
- `/uk/events`, `/uk/events/add`, `/uk/events/promote`, `POST /api/submissions`.
- `/uk/app`.
- Short links: `/guide/*`, `/tools/*`, `/events/*` 308-redirect to `/uk/…` (the app shares `/guide/<id>`).
- `/.well-known/apple-app-site-association` covers `/uk/guide/*` and `/guide/*`.
- All new URLs are in `sitemap.xml` (`lib/site/sitemap.ts`).

## Data

- Guides: `GET sweezy-api /guides/?country_code=CH|DE|AT&limit=500`, ISR 1 h, falls back per country to `data/site/guides-snapshot.json` (137 guides, 17 Dec 2026) when Render is asleep. Entries whose title is not Ukrainian render with `noindex` and stay out of listings (113 listed).
- Events: `GET sweezy-api /events/` per country, ISR 10 min. The API has 0 approved events today.

## Owner actions

1. Domain. The iOS app shares `https://sweezy.app/guide/<id>` and only accepts that host, but `www.sweezy.app` serves another project ("Daily Life Companion", app id 6753932056). Either point sweezy.app here or change the app to sweezy.world.
2. Universal Links: add `applinks:www.sweezy.world` (or the chosen domain) to the app's Associated Domains entitlement. AASA uses `4538FQ4SA4.com.sweezy.mobile`.
3. Submissions: set `SUBMISSIONS_WEBHOOK_URL` (and optionally `SUBMISSIONS_WEBHOOK_SECRET`) in Vercel. Without it the event and promotion forms fall back to a prefilled email to support@sweezy.world.
4. Promotions are manual: after payment, add `{ eventId, kind, until }` to `PROMOTIONS` in `lib/site/events.ts`.
5. CH guides have no `verified_at` or `source_url` in the API, so their pages show no check date and only the national portals as sources.
6. Holiday tables and letter wording should get a legal read before promotion (notes in the tools pages).
