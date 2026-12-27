import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/gapPages4.js
export const metadata = agencyMetadata("coaching-institute-website");

export default function Page() {
  return <AgencyLanding slug="coaching-institute-website" />;
}
