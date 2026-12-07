import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/gapPages.js
export const metadata = agencyMetadata("website-banane-ka-kharcha");

export default function Page() {
  return <AgencyLanding slug="website-banane-ka-kharcha" />;
}
