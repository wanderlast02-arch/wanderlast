import { notFound } from "next/navigation";
import ExperiencePage from "../../../../experiences/[slug]/page";
import { getCreteLandingSlugs } from "../../../../../lib/creteLandingSlugs";

export const metadata = {
  robots: { index: false, follow: false },
};

export default function GaliniExperiencePage({ params, searchParams }) {
  if (!getCreteLandingSlugs().includes(params.slug)) notFound();
  return <ExperiencePage params={params} searchParams={searchParams} isKiosk />;
}
