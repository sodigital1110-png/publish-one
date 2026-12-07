import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/gapPages.js
export const metadata = agencyMetadata("videographer-kolkata");

export default function Page() {
  return <AgencyLanding slug="videographer-kolkata" />;
}
