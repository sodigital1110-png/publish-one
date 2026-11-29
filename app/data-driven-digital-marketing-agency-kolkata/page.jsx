import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/agencyPages.js
export const metadata = agencyMetadata("data-driven-digital-marketing-agency-kolkata");

export default function Page() {
  return <AgencyLanding slug="data-driven-digital-marketing-agency-kolkata" />;
}
