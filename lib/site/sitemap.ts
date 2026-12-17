import type { MetadataRoute } from "next";
import { SITE_URL } from "./config";
import { getListedGuides } from "./guides";
import { getHolidayRoutes } from "./holidays";
import { getLetterRoutes } from "./letters";

type Entry = MetadataRoute.Sitemap[number];

/** Ukrainian-only sections under /uk: API guides, tools, events and the app page. */
export async function getUaSectionEntries(): Promise<Entry[]> {
  const guides = await getListedGuides();
  const pages = [
    "/uk/guide",
    "/uk/tools",
    ...getLetterRoutes(),
    "/uk/tools/holidays",
    ...getHolidayRoutes(),
    "/uk/tools/freibetrag",
    "/uk/events",
    "/uk/events/add",
    "/uk/events/promote",
    "/uk/app",
  ];
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...guides.map((guide) => ({
      url: `${SITE_URL}/uk/guide/${guide.slug}`,
      ...(guide.verified_at ? { lastModified: new Date(guide.verified_at) } : {}),
    })),
  ];
}
