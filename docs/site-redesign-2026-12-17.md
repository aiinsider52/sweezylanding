# Light restyle and Ukrainian sections — 17 December 2026

Brief: `~/Desktop/SWEEEZY/site-brief.md`. Built on `night-audit-2026-11-24` (Stripe checkout, SEO fixes), branch `redesign/light-dach`.

The owner asked to extend the existing sweezy.world rather than replace it, then to restyle the whole site in the light direction: calmer, smaller, cleaner. Routes and the home hero video stay. The new content parts are Ukrainian-only and live under `/uk`.

## Light restyle in the app's design

The site follows the Sweezy 2.5 app kit (`DesignSystem/Components/EditorialKit.swift`, `JourneyGlass.swift`): white page, blue kicker `#1F5EFF`, heavy uppercase marketing titles with a lime `#C7FF05` marker line, hairline rows with a soft square icon and a chevron, black and lime pill buttons.

- Light is the default theme (`lib/theme.ts`, `app/layout.tsx`); dark stays behind the header toggle. Tokens in `app/theme.css` use the app's colours: page `#fff`, soft surface `#f5f5f1`, hairline `#eaeae5`, text `#111110`, secondary `#6e6e68`, `--theme-kicker`. Every hard-coded lime uses `#c7ff05`.
- Header: logo, five links like the app's tab bar (UA: Гайди, Інструменти, Події, Блог, Магазин), language, lime "Завантажити". No dropdowns; the phone menu has the same five rows and a few chips for the rest.
- Home (`LandingPage.tsx`, `home.module.css`): hero video, App Store screens strip (`public/site/screens`, arrows on desktop), three countries, on `/uk` guides and tools as rows, FAQ, closing card with the real app home screen (`app-home.webp`). Numbers, topics, places, steps, reviews, community, services and partner blocks were removed from the home page; those pages stay reachable from the menu and footer.
- Footer: brand, App Store button, socials, three short link columns, legal line.
- `/uk` section pages use 900-weight sentence-case titles and blue kickers, like in-app screen titles.
- Other pages keep their layouts on the new tokens; legal, starter kit, jobs and planning lost their black slabs.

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
