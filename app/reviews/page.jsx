import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/gapPages2.js
export const metadata = agencyMetadata("reviews");

export default function Page() {
  return <AgencyLanding slug="reviews" />;
}
