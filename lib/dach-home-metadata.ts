import type { Metadata } from "next";
import type { Locale } from "./i18n";
import { BASE_URL, buildLocaleAlternates } from "./alternates";
import { DEFAULT_OG_IMAGE } from "./social";

const COPY = {
  uk: { title: "Sweezy — застосунок для переїзду до Швейцарії, Німеччини та Австрії", description: "Sweezy — безкоштовний застосунок для iPhone, сайт і спільнота для українців у Швейцарії, Німеччині та Австрії: статус S, реєстрація, робота, страхування, бізнес." },
  en: { title: "Sweezy App — Moving to Switzerland, Germany & Austria", description: "Sweezy is a free iPhone app, website and community for newcomers: guides to registration, permits, work and taxes in Switzerland, Germany and Austria." },
  de: { title: "Sweezy App — Umzug in die Schweiz, nach Deutschland & Österreich", description: "Sweezy ist eine kostenlose iPhone-App, Website und Community für Neuankömmlinge: Anmeldung, Bewilligung, Arbeit und Krankenkasse in CH, DE und AT." },
};
export function dachHomeMetadata(locale: Locale): Metadata {
  const copy = COPY[locale];
  const image = { url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Sweezy — DE · AT · CH" };
  return { ...copy, alternates: buildLocaleAlternates(locale), openGraph: { ...copy, url: `${BASE_URL}/${locale}`, type: "website", locale: locale === "uk" ? "uk_UA" : locale === "de" ? "de_DE" : "en_US", siteName: "Sweezy", images: [image] }, twitter: { card: "summary_large_image", ...copy, images: [image] }, robots: { index: true, follow: true } };
}
