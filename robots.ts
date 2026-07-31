import SiteClient from "./components/SiteClient";
import { siteConfig } from "./config/site";

export default function Home() {
  const sameAs = siteConfig.contact.hasInstagram ? [siteConfig.contact.instagram] : [];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.brand.name,
    description: siteConfig.brand.tagline,
    url: siteConfig.brand.url,
    areaServed: siteConfig.brand.city,
    serviceType: siteConfig.services.map((service) => service.title),
    priceRange: "$$",
    ...(siteConfig.contact.hasEmail ? { email: siteConfig.contact.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };

  const safeStructuredData = JSON.stringify(structuredData).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeStructuredData }}
      />
      <SiteClient />
    </>
  );
}
