import type { Metadata } from "next";
import { LandingPage } from "../components/home/LandingPage";
import { UaHomeSections } from "../components/home/UaHomeSections";
import { NewYearSection, SeasonHolidaysSection } from "../components/season/SeasonSections";
import { dachHomeMetadata } from "../../lib/dach-home-metadata";

export const metadata: Metadata = dachHomeMetadata("uk");
export const revalidate = 3600;

export default function UkPage() {
  return (
    <LandingPage
      locale="uk"
      extraSections={
        <>
          <SeasonHolidaysSection />
          <UaHomeSections />
          <NewYearSection />
        </>
      }
    />
  );
}
