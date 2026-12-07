import { AgencyLanding, agencyMetadata } from "../../components/AgencyLanding";

// Content: app/lib/gapPages.js
export const metadata = agencyMetadata("bn/website-toiri-khoroch");

export default function Page() {
  return <AgencyLanding slug="bn/website-toiri-khoroch" />;
}
