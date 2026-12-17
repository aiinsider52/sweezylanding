import type { MetadataRoute } from "next";
import { SHOP_PRODUCTS } from "../data/shop";
import { promises as fs } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cantons } from "../data/cantons";
import { travelDestinations } from "../data/travel-destinations";
import { PLACE_CATEGORIES, placeRegions } from "../data/place-hubs";
import { isLocale, isRedirectedBlogPost } from "../lib/blog";
import { ukrainianServices, servicePath } from "../data/ukrainian-services";
import { serviceHubs } from "../data/service-hubs";
import { COUNTRIES, DACH_TOPICS, REVIEWED_AT } from "../data/dach";
import { BUSINESS_CONTACTS_CHECKED_AT } from "../data/business-contacts";
import { CITY_SLUGS, cityPath, dachCities } from "../lib/dach-cities";
import { RICH_CANTONS } from "../data/canton-rich-content";
import { getDestinationDepth } from "../data/destination-depth";
import { getUaSectionEntries } from "../lib/site/sitemap";

const SITE_URL = "https://www.sweezy.world";
const LOCALES = ["en", "uk", "de"] as const;
const STATIC_PAGES = ["support", "privacy", "terms", "cookies"] as const;
const LOCALIZED_PAGES = ["about", "community", "planning", "editorial", "authors/sweezy-team", "starter-kit", "swiss-bucket-list", "partners"] as const;

type SitemapEntry = MetadataRoute.Sitemap[number];

async function pathExists(targetPath: string) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function collectMdxFiles(dir: string): Promise<string[]> {
  if (!(await pathExists(dir))) return [];

  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) return collectMdxFiles(fullPath);
      if (entry.isFile() && /\.(md|mdx)$/i.test(entry.name)) return [fullPath];
      return [];
    }),
  );

  return files.flat();
}

async function getBlogEntries(): Promise<SitemapEntry[]> {
  const blogDir = path.join(process.cwd(), "content", "blog");
  const files = await collectMdxFiles(blogDir);
  const indexableFiles = files.filter((filePath) => {
    const slug = path.basename(filePath).replace(/\.(md|mdx)$/i, "");
    const locale = path.basename(path.dirname(filePath));
    return isLocale(locale) && !isRedirectedBlogPost(locale, slug);
  });

  return Promise.all(
    indexableFiles.map(async (filePath) => {
      const source = await fs.readFile(filePath, "utf8");
      const { data } = matter(source);
      const slug = path.basename(filePath).replace(/\.(md|mdx)$/i, "");
      const locale = path.basename(path.dirname(filePath));
      const lastModified = data.updatedAt ?? data.publishedAt;

      return {
        url: `${SITE_URL}/${locale}/blog/${slug}`,
        ...(lastModified ? { lastModified: new Date(lastModified) } : {}),
      } satisfies SitemapEntry;
    }),
  );
}


// Same review dates the pages publish as dateModified, so lastmod never claims an unreviewed change.
function reviewedDate(page: string): string | undefined {
  const [, locale, section, slug, extra] = page.split("/");
  if (!slug || extra) return undefined;
  if (section === "guides") {
    const rich = RICH_CANTONS[slug] as Record<string, { reviewedAt?: string } | undefined> | undefined;
    return rich?.[locale]?.reviewedAt ?? rich?.en?.reviewedAt;
  }
  if (section === "places") return getDestinationDepth(slug)?.reviewedAt;
  return undefined;
}

async function getStaticEntries(): Promise<SitemapEntry[]> {
  const appDir = path.join(process.cwd(), "app");
  const pages: string[] = [...LOCALES.map((locale) => `/${locale}`)];
  const zurichRegistration = path.join(appDir, "[locale]", "guides", "zurich", "registration", "page.tsx");
  const ukrainianStatusUpdates = path.join(appDir, "uk", "status-s-updates", "page.tsx");
  const localizedBlogIndex = path.join(appDir, "[locale]", "blog", "page.tsx");
  const localizedGuidesIndex = path.join(appDir, "[locale]", "guides", "page.tsx");
  const localizedCantonGuide = path.join(appDir, "[locale]", "guides", "[canton]", "page.tsx");
  const localizedPlacesIndex = path.join(appDir, "[locale]", "places", "page.tsx");
  const localizedPlace = path.join(appDir, "[locale]", "places", "[slug]", "page.tsx");
  const localizedJobsIndex = path.join(appDir, "[locale]", "jobs", "page.tsx");
  const localizedJobsPost = path.join(appDir, "[locale]", "jobs", "post", "page.tsx");

  if (await pathExists(localizedBlogIndex)) {
    pages.push(...LOCALES.map((locale) => `/${locale}/blog`));
  }

  if (await pathExists(ukrainianStatusUpdates)) {
    pages.push("/uk/status-s-updates");
  }

  if (await pathExists(localizedGuidesIndex)) {
    pages.push(...LOCALES.map((locale) => `/${locale}/guides`));
  }

  if (await pathExists(localizedCantonGuide)) {
    pages.push(
      ...LOCALES.flatMap((locale) =>
        cantons.map((canton) => `/${locale}/guides/${canton.slug}`),
      ),
    );
  }

  if (await pathExists(zurichRegistration)) {
    pages.push("/en/guides/zurich/registration");
  }

  if (await pathExists(localizedPlacesIndex)) {
    pages.push(...LOCALES.map((locale) => `/${locale}/places`));
    pages.push(...LOCALES.flatMap((locale) => PLACE_CATEGORIES.map((category) => `/${locale}/places/category/${category}`)));
    pages.push(...LOCALES.flatMap((locale) => placeRegions().map((region) => `/${locale}/places/region/${region}`)));
  }

  if (await pathExists(localizedPlace)) {
    pages.push(...LOCALES.flatMap((locale) => travelDestinations.map((place) => `/${locale}/places/${place.slug}`)));
  }

  if (await pathExists(localizedJobsIndex)) {
    pages.push(...LOCALES.map((locale) => `/${locale}/jobs`));
  }

  if (await pathExists(localizedJobsPost)) {
    pages.push(...LOCALES.map((locale) => `/${locale}/jobs/post`));
  }

  for (const slug of LOCALIZED_PAGES) {
    const localizedPage = path.join(appDir, "[locale]", slug, "page.tsx");
    if (await pathExists(localizedPage)) {
      pages.push(...LOCALES.map((locale) => `/${locale}/${slug}`));
    }
  }

  for (const slug of STATIC_PAGES) {
    const rootPage = path.join(appDir, slug, "page.tsx");
    if (await pathExists(rootPage)) {
      pages.push(`/${slug}`);
    }

    for (const locale of LOCALES) {
      const localizedPage = path.join(appDir, locale, slug, "page.tsx");
      if (await pathExists(localizedPage)) {
        pages.push(`/${locale}/${slug}`);
      }
    }
  }

  return pages.map((page) => {
    const lastModified = reviewedDate(page);
    return { url: `${SITE_URL}${page}`, ...(lastModified ? { lastModified: new Date(lastModified) } : {}) } satisfies SitemapEntry;
  });
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [staticEntries, blogEntries, uaEntries] = await Promise.all([
    getStaticEntries(),
    getBlogEntries(),
    getUaSectionEntries(),
  ]);

  return [...staticEntries, ...blogEntries, ...uaEntries,
    ...LOCALES.flatMap(locale => [
      { url: `${SITE_URL}/${locale}/shop` },
      ...SHOP_PRODUCTS.map(product => ({ url: `${SITE_URL}/${locale}/shop/${product.slug}` })),
      { url: `${SITE_URL}/${locale}/countries`, lastModified: new Date(REVIEWED_AT) },
      { url: `${SITE_URL}/${locale}/resources`, lastModified: new Date(REVIEWED_AT) },
      ...COUNTRIES.map(country => ({ url: `${SITE_URL}/${locale}/countries/${country}`, lastModified: new Date(REVIEWED_AT) })),
      ...CITY_SLUGS.map(city => ({ url: `${SITE_URL}${cityPath(locale,city)}`, lastModified: new Date(dachCities[city].reviewedAt) })),
      ...(["germany", "austria"] as const).flatMap(country => DACH_TOPICS.map(topic => ({ url: `${SITE_URL}/${locale}/countries/${country}/${topic}`, lastModified: new Date(topic === "business" ? BUSINESS_CONTACTS_CHECKED_AT : REVIEWED_AT) }))),
    ]),
    ...serviceHubs.map(hub => ({ url: `${SITE_URL}/uk/services/${hub.kind}/${hub.slug}` })),
    { url: `${SITE_URL}/uk/services`, lastModified: new Date("2026-10-27") },
    ...ukrainianServices.map((service) => ({ url: `${SITE_URL}${servicePath(service)}`, lastModified: new Date(service.checkedAt) })),
  ];
}
