import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/gapPages.js
export const metadata = agencyMetadata("digital-marketing-agency-barasat");

export default function Page() {
  return <AgencyLanding slug="digital-marketing-agency-barasat" />;
}
