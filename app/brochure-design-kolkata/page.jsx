import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/gapPages.js
export const metadata = agencyMetadata("brochure-design-kolkata");

export default function Page() {
  return <AgencyLanding slug="brochure-design-kolkata" />;
}
