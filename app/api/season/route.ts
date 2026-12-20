import { getAllEvents } from "../../../lib/site/events";
import { isChristmasMarket, isUkrainianChristmas } from "../../../lib/site/season";

export const revalidate = 600;

/** Counts for the festive ribbon: Christmas markets and Ukrainian Christmas events that are still on. */
export async function GET() {
  const events = await getAllEvents();
  return Response.json(
    {
      markets: events.filter(isChristmasMarket).length,
      ukrainian: events.filter(isUkrainianChristmas).length,
    },
    { headers: { "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600" } },
  );
}
