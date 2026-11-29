import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/agencyPages.js
export const metadata = agencyMetadata("affordable-digital-marketing-company-kolkata");

export default function Page() {
  return <AgencyLanding slug="affordable-digital-marketing-company-kolkata" />;
}
