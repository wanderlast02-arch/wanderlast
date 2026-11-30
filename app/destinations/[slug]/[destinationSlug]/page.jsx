import DestinationDetailPage from "../../../destination/[countrySlug]/[destinationSlug]/page";
import CreteDestinationPage, { metadata as creteMetadata } from "./CreteDestinationPage";

export function generateMetadata({ params }) {
  return params.slug === "greece" && params.destinationSlug === "crete" ? creteMetadata : {};
}

export default function CountryDestinationPage({ params }) {
  if (params.slug === "greece" && params.destinationSlug === "crete") return <CreteDestinationPage />;
  return (
    <DestinationDetailPage
      params={{ countrySlug: params.slug, destinationSlug: params.destinationSlug }}
    />
  );
}
