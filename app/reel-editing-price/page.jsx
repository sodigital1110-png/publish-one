import { AgencyLanding, agencyMetadata } from "../components/AgencyLanding";

// Content: app/lib/gapPages.js
export const metadata = agencyMetadata("reel-editing-price");

export default function Page() {
  return <AgencyLanding slug="reel-editing-price" />;
}
