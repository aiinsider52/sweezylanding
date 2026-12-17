/**
 * Universal Links: guide pages open in the Sweezy app when it is installed.
 * Team ID and bundle ID come from the iOS project (sweezy.xcodeproj, app target com.sweezy.mobile).
 * The app must also list `applinks:<this host>` in its Associated Domains entitlement.
 */
const APP_ID = "4538FQ4SA4.com.sweezy.mobile";

export const dynamic = "force-static";

export function GET() {
  const body = {
    applinks: {
      details: [
        {
          appIDs: [APP_ID],
          components: [
            { "/": "/uk/guide/*", comment: "Guide pages" },
            { "/": "/guide/*", comment: "Short guide links, redirected to /uk/guide on the web" },
          ],
        },
      ],
    },
  };
  return new Response(JSON.stringify(body), {
    headers: { "content-type": "application/json", "cache-control": "public, max-age=3600" },
  });
}
