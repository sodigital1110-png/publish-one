import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/gapPages.js
export const metadata = agencyMetadata("reel-shoot-kolkata");

export default function Page() {
  return <AgencyLanding slug="reel-shoot-kolkata" />;
}
