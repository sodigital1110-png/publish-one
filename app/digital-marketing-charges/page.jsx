import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/gapPages3.js
export const metadata = agencyMetadata("digital-marketing-charges");

export default function Page() {
  return <AgencyLanding slug="digital-marketing-charges" />;
}
