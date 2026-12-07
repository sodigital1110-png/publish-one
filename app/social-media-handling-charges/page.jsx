import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/gapPages2.js
export const metadata = agencyMetadata("social-media-handling-charges");

export default function Page() {
  return <AgencyLanding slug="social-media-handling-charges" />;
}
