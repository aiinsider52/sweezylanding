# Light restyle and Ukrainian sections — 17 December 2026

Brief: `~/Desktop/SWEEEZY/site-brief.md`. Built on `night-audit-2026-11-24` (Stripe checkout, SEO fixes), branch `redesign/light-dach`.

The owner asked to extend the existing sweezy.world rather than replace it, then to restyle the whole site in the light direction: calmer, smaller, cleaner. Routes and the home hero video stay. The new content parts are Ukrainian-only and live under `/uk`.

## Light restyle in the app's design

The site follows the Sweezy 2.5 app kit (`DesignSystem/Components/EditorialKit.swift`, `JourneyGlass.swift`): white page, blue kicker `#1F5EFF`, heavy uppercase marketing titles with a lime `#C7FF05` marker line, hairline rows with a soft square icon and a chevron, black and lime pill buttons.

- Light is the default theme (`lib/theme.ts`, `app/layout.tsx`); dark stays behind the header toggle. Tokens in `app/theme.css` use the app's colours: page `#fff`, soft surface `#f5f5f1`, hairline `#eaeae5`, text `#111110`, secondary `#6e6e68`, `--theme-kicker`. Every hard-coded lime uses `#c7ff05`.
- Header: a floating glass capsule (`SiteHeader.module.css`) with the logo, five links with tab-bar icons on a segmented track (the current one lime), language, and a black App Store pill. The phone menu opens as a card under the capsule. Main content is offset 80 px (72 px on phones) in `app/theme.css`.
- Home (`LandingPage.tsx`, `home.module.css`): hero video, App Store screens strip (`public/site/screens`, arrows on desktop), three countries, on `/uk` guides and tools as rows, FAQ, closing card with the real app home screen (`app-home.webp`). Numbers, topics, places, steps, reviews, community, services and partner blocks were removed from the home page; those pages stay reachable from the menu and footer. Home sections run the full width of the window. On `/uk`, guides and tools are a bento: a library card (guide count, per-country counts, five guides) and four tool tiles with live figures (letter templates, next Zurich holiday, 100 € Freibetrag, upcoming events).
- Country hubs (`/[locale]/countries/[country]`, `country.module.css`): full-width photo hero, three topic tiles, cities and routes as grouped rows, support cards, source chips, photo tiles for the other countries. The PDF banner and community panel use the soft card style.
- Footer: brand, App Store button, socials, three short link columns, legal line.
- Shared kit (`app/components/kit/Kit.tsx`, `kit.module.css`): `PageHead`, `SectionHead`, `DisplayTitle` (splits an existing title so its second half sits on the lime marker), `Row`, `Tile`, pills, soft cards, chips and the home-style FAQ. Other pages are built from it so they read like the home page. Breadcrumbs are 13 px muted.
- Shop (`shop.module.css`): uppercase title with the marker, three stat tiles, a product bento (lifestyle photo and two studio shots); mood tiles with a white label pill and count; kickers show real counts; filters as pills in a soft sticky bar; product cards on soft photos with the price and an arrow circle; the selection is one dark card; the featured product sits next to a soft story card; steps are tiles (first dark); FAQ as on the home page. The ticker and the "Swiss Edit" stamp were removed. The product page uses the same cards, a dark "how it looks" card and an uppercase product title.
- Every other page now uses the same language: blog (feed of photo cards, calm 72ch post column), canton guides (photo tiles), places and bucket list (photo hero card, soft fact tiles), services and community, partners, jobs and planning, the `/uk` guide, tools and events section, countries index with topic and city guides, resources, starter kit, legal pages and support. Page heads come from the kit; the mascot is gone from page heads; content, links, ids, `data-*` attributes and JSON-LD are unchanged.
- `StarterKitBanner` and `TravelKitBanner` are soft or photo cards with the real PDF cover instead of the mascot.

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
