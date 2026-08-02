import { categoryItems } from "@/lib/home";
import { siteConfig } from "@/lib/site";

export function getHomePageJsonLd() {
  const categories = categoryItems.map((item) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: item.title,
      description: item.description,
    },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        sameAs: [siteConfig.instagram],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.name,
        url: siteConfig.url,
        inLanguage: "az-AZ",
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#custom-furniture-service`,
        name: "Fərdi ölçüdə premium mebel istehsalı",
        serviceType: "Custom furniture manufacturing",
        provider: {
          "@id": `${siteConfig.url}/#organization`,
        },
        areaServed: {
          "@type": "Country",
          name: "Azerbaijan",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Mebel istehsal istiqamətləri",
          itemListElement: categories,
        },
      },
    ],
  } as const;
}