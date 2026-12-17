import type { Metadata } from "next";
import "./ua.css";

// Defaults for every Ukrainian-only section. Pages set their own title,
// description, canonical and Open Graph; these keep the /uk home's social
// title and canonical from leaking into them.
export const metadata: Metadata = {
  title: { template: "%s — Sweezy", default: "Sweezy українською" },
  openGraph: { siteName: "Sweezy", locale: "uk_UA", type: "website" },
  twitter: { card: "summary_large_image" },
};

/* Ukrainian-only sections (API guides, tools, events, app page). The site's own
   header, footer and theme come from the root layout; this only scopes tokens. */
export default function UaSectionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" className="ua">
      {children}
    </main>
  );
}
