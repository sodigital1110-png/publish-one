import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/agencyPages.js
export const metadata = agencyMetadata("trusted-digital-marketing-agency-kolkata");

export default function Page() {
  return <AgencyLanding slug="trusted-digital-marketing-agency-kolkata" />;
}
