import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { DiscoveryProvider } from "@/components/marketing/discovery-context";
import { Hero } from "@/components/marketing/hero";
import { Discovery } from "@/components/marketing/discovery";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { ProductShowcase, KitchenProfileShowcase } from "@/components/marketing/product-showcase";
import { Community } from "@/components/marketing/community";
import { CustomerBenefits, KitchenBenefits, FinalCta } from "@/components/marketing/benefits";
import { Reviews } from "@/components/marketing/reviews";
import { AppPromo } from "@/components/marketing/app-promo";
import { site } from "@/constants/site";

export const metadata: Metadata = pageMetadata({
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

/** Structured data describing what Potlly is, for search results. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en-CA",
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      description:
        "A marketplace that helps people across the Greater Toronto Area find local Nigerian and West African food entrepreneurs and small kitchens nearby, and helps those kitchens list their menus.",
      email: site.contact.general,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/logo/512x512.png`,
        width: 512,
        height: 512,
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Greater Toronto Area, Ontario, Canada",
      },
      sameAs: [...(site.apps.ios ? [site.apps.ios] : []), ...site.socials.map((s) => s.href)],
    },
    {
      "@type": "MobileApplication",
      "@id": `${site.url}/#mobile-app`,
      name: site.name,
      operatingSystem: "iOS",
      applicationCategory: "FoodApplication",
      url: site.apps.ios,
      downloadUrl: site.apps.ios,
      offers: { "@type": "Offer", price: 0, priceCurrency: "CAD" },
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <DiscoveryProvider>
        <Hero />
        <Discovery />
      </DiscoveryProvider>
      <HowItWorks />
      <ProductShowcase />
      <KitchenProfileShowcase />
      <Community />
      <CustomerBenefits />
      <KitchenBenefits />
      <Reviews />
      <AppPromo />
      <FinalCta />
    </>
  );
}
