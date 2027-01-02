import "./about.css";
import { AboutPageSection } from "./AboutPageSection";
import { AboutDetails } from "./AboutDetails";
import { aboutFaqs } from "../lib/faqs";
import { absoluteUrl } from "../lib/site";
import { pageMetadata, JsonLd, graph, breadcrumbSchema, faqSchema, ORG_ID /*, personId */ } from "../lib/seo";
// import { site } from "../lib/site";

export const metadata = pageMetadata({
  title: "About Us: Digital Agency in Kolkata",
  description:
    // "Meet SO Digital, the Kolkata digital agency founded by Diganta Das and Swatyik Kundu: data, design and strategy that grow brands online.",
    "SO Digital is a digital marketing agency in Krishnapur, Kolkata: websites, SEO, AI search, Meta and Google Ads, social media, design and video across India.",
  path: "/about",
});

const About = () => {

  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "AboutPage",
            "@id": `${absoluteUrl("/about")}#webpage`,
            url: absoluteUrl("/about"),
            name: "About SO Digital",
            dateModified: "2027-01-02",
            about: { "@id": ORG_ID },
            mainEntity: { "@id": ORG_ID },
            // mentions: site.founders.map((f) => ({ "@id": personId(f.id) })),
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          faqSchema(aboutFaqs)
        )}
      />
      <AboutPageSection>
        <AboutDetails />
      </AboutPageSection>
    </>
  );
};

export default About;
