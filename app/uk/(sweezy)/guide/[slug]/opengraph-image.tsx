import { getCountry } from "../../../../../lib/site/config";
import { categoryLabel, getGuideBySlug } from "../../../../../lib/site/guides";
import { OG_SIZE, renderOg } from "../../../../../lib/site/og";

export const runtime = "nodejs";
export const alt = "Гайд Sweezy";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: { slug: string } }) {
  const guide = await getGuideBySlug(decodeURIComponent(params.slug));
  if (!guide) return renderOg({ kicker: "Гайди українською", title: "Sweezy" });
  const country = getCountry(guide.country_code);
  return renderOg({ kicker: `${categoryLabel(guide.category)} · ${country?.name ?? ""}`, title: guide.title });
}
