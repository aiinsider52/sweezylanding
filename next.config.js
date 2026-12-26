/** @type {import('next').NextConfig} */
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(self \"https://checkout.stripe.com\")" },
];

// Public images keep stable names, so cache for a day and revalidate in the background for a week.
const ASSET_CACHE = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];

const nextConfig = {
  images: {
    // Vercel's image optimiser answers 402 once the plan's quota is used up, which blanked
    // every picture on the site. Sources in /public are already web-sized (webp or
    // compressed jpg/png under ~650 KB), so they are served as they are.
    unoptimized: true,
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      ...["shop", "brand", "destinations", "editorial", "images", "app-frames", "cinematic", "screenshots", "fonts"].map((dir) => ({ source: `/${dir}/:path*`, headers: ASSET_CACHE })),
    ];
  },
  experimental: {
    outputFileTracingExcludes: { "/**": ["./private/shop/**/*"] },
    // Keep Cyrillic fonts with Node image routes in traced deployments.
    outputFileTracingIncludes: {
      "/**/opengraph-image": ["./public/fonts/NotoSans-*.ttf", "./public/editorial/posts/social/*.jpg"],
      "/**/twitter-image": ["./public/fonts/NotoSans-*.ttf", "./public/editorial/posts/social/*.jpg"],
      "/api/download/**": ["./public/downloads/*.pdf"],
      // Agent search reads the journal MDX at request time.
      "/search.json": ["./content/blog/**/*"],
      "/fetch.json": ["./content/blog/**/*"],
      "/mcp": ["./content/blog/**/*"],
      // The sitemap is regenerated at runtime (ISR) and lists the journal from disk.
      "/sitemap.xml": ["./content/blog/**/*"],
    },
  },
  async redirects() {
    return [
      // Short links for the Ukrainian-only sections (the app shares /guide/<id> links).
      { source: "/guide", destination: "/uk/guide", permanent: true },
      { source: "/guide/:slug", destination: "/uk/guide/:slug", permanent: true },
      { source: "/tools/:path*", destination: "/uk/tools/:path*", permanent: true },
      { source: "/events/:path*", destination: "/uk/events/:path*", permanent: true },
      {
        source: "/cookie-policy",
        destination: "/cookies",
        permanent: true,
      },
      {
        source: "/terms-of-service",
        destination: "/terms",
        permanent: true,
      },
      {
        source: "/en/blog/moving-to-zurich-guide",
        destination: "/en/guides/zurich",
        permanent: true,
      },
      {
        source: "/uk/blog/poshuk-roboty-u-shveytcariyi",
        destination: "/uk/blog/poshuk-roboty-shveytcariya-2026",
        permanent: true,
      },
      {
        source: "/uk/blog/status-s-shveytcariya-2026",
        destination: "/uk/blog/status-s-shveytcariya-povnyy-gid",
        permanent: true,
      },
      {
        source: "/de/blog/krankenversicherung-schweiz-expats",
        destination: "/de/blog/krankenversicherung-expats-schweiz",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
