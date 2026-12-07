import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/gapPages.js
export const metadata = agencyMetadata("website-under-5000");

export default function Page() {
  return <AgencyLanding slug="website-under-5000" />;
}
