import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/agencyPages.js
export const metadata = agencyMetadata("b2b-digital-marketing-agency-kolkata");

export default function Page() {
  return <AgencyLanding slug="b2b-digital-marketing-agency-kolkata" />;
}
