import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/gapPages4.js
export const metadata = agencyMetadata("photographer-in-kolkata");

export default function Page() {
  return <AgencyLanding slug="photographer-in-kolkata" />;
}
