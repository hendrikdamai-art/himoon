import { shopCategories, siteConfig } from "@/lib/site-config";
import { PRICE_RANGE_IDR, SITE_CONTENT_UPDATED } from "@/lib/seo/constants";
import type { BlogPost, GuideFaq, Product } from "@/types/catalog";
import { formatPrice, productPath, resolveShopeeCheckoutUrl } from "@/lib/utils";

function absoluteUrl(pathOrUrl: string) {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) return pathOrUrl;
  return `${siteConfig.url}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Store", "LocalBusiness"],
    "@id": `${siteConfig.url}/#localbusiness`,
    name: siteConfig.businessName,
    legalName: siteConfig.businessName,
    alternateName: [
      siteConfig.name,
      "HiMoon Mom, Baby and Kids Shop",
      "Toko Bayi HiMoon Badung",
    ],
    disambiguatingDescription: siteConfig.disambiguatingDescription.id,
    description: `${siteConfig.description.id} ${siteConfig.disambiguatingDescription.id}`,
    url: siteConfig.url,
    image: `${siteConfig.url}/logo.png`,
    logo: `${siteConfig.url}/logo.png`,
    email: siteConfig.email,
    telephone: `+${siteConfig.whatsappNumber.replace(/\D/g, "")}`,
    priceRange: `${formatPrice(PRICE_RANGE_IDR.min)}-${formatPrice(PRICE_RANGE_IDR.max)}`,
    currenciesAccepted: "IDR",
    paymentAccepted: "Cash, Shopee",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Abianbase, Kec. Mengwi, Kabupaten Badung, Bali, Indonesia",
    },
    areaServed: siteConfig.areaServed.map((name) => ({
      "@type": "AdministrativeArea",
      name,
    })),
    hasMap: siteConfig.googleMapsShareUrl,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "google_kg_mid",
      value: siteConfig.googleKnowledgeGraphId,
    },
    sameAs: [
      siteConfig.shopeeShopUrl,
      siteConfig.social.instagram,
      siteConfig.social.facebook,
      siteConfig.googleMapsUrl,
      siteConfig.googleMapsShareUrl,
      siteConfig.googleKnowledgeGraphUrl,
      `${siteConfig.url}/llms.txt`,
    ],
    knowsAbout: [
      "MPASI",
      "perlengkapan bayi",
      "popok bayi",
      "perawatan kulit bayi",
      "toko bayi Bali",
    ],
    subjectOf: {
      "@type": "CreativeWork",
      url: `${siteConfig.url}/llms-full.txt`,
      name: "HiMoon AI index (full)",
    },
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    alternateName: [siteConfig.businessName, "himoonbabykids"],
    url: siteConfig.url,
    inLanguage: "id-ID",
    publisher: { "@id": `${siteConfig.url}/#localbusiness` },
    dateModified: SITE_CONTENT_UPDATED,
    description: siteConfig.disambiguatingDescription.id,
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteConfig.url}/contact#webpage`,
    url: `${siteConfig.url}/contact`,
    name: "Kontak HiMoon Baby & Kids di Badung",
    description:
      "WhatsApp, email, Shopee, dan toko fisik HiMoon Mom, Baby & Kids Shop di Jl. Cica - Abianbase No.11b, Abianbase, Kec. Mengwi, Kabupaten Badung, Bali 80351.",
    inLanguage: "id-ID",
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    about: { "@id": `${siteConfig.url}/#localbusiness` },
    mainEntity: { "@id": `${siteConfig.url}/#localbusiness` },
  };
}

export function webPageSchema({
  path,
  name,
  description,
  dateModified = SITE_CONTENT_UPDATED,
}: {
  path: string;
  name: string;
  description: string;
  dateModified?: string;
}) {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "id-ID",
    dateModified,
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["[data-speakable]"],
    },
    relatedLink: [`${siteConfig.url}/llms.txt`, `${siteConfig.url}/llms-full.txt`],
  };
}

export function faqSchema(faqs: readonly GuideFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question.id,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer.id,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function articleSchema(guide: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title.id,
    description: guide.excerpt.id,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    inLanguage: "id-ID",
    image: guide.image,
    mainEntityOfPage: `${siteConfig.url}/blog/${guide.slug}`,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logo.png`,
      },
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["[data-speakable]"],
    },
  };
}

export function aggregateOfferSchema({
  path,
  name = "Katalog perlengkapan bayi HiMoon",
  description,
  lowPrice,
  highPrice,
  offerCount,
}: {
  path: string;
  name?: string;
  description?: string;
  lowPrice: number;
  highPrice: number;
  offerCount: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    url: absoluteUrl(path),
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "IDR",
      lowPrice: String(lowPrice),
      highPrice: String(highPrice),
      offerCount: String(offerCount),
      availability: "https://schema.org/InStock",
      url: siteConfig.shopeeShopUrl,
    },
  };
}

export function itemListSchema(
  name: string,
  items: { name: string; url: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

export function productSchema(product: Product) {
  const pageUrl = absoluteUrl(productPath(product));
  const categoryLabel =
    shopCategories.find((category) => category.slug === product.category)?.label.id ??
    product.category;

  const offer: Record<string, unknown> = {
    "@type": "Offer",
    url: resolveShopeeCheckoutUrl(product),
    priceCurrency: "IDR",
    availability: product.inStock
      ? "https://schema.org/InStock"
      : "https://schema.org/OutOfStock",
    itemCondition: "https://schema.org/NewCondition",
    seller: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.shopeeShopUrl,
    },
  };

  if (product.price > 0) {
    offer.price = String(product.price);
  }

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: absoluteUrl(product.image),
    description: `${product.name} di HiMoon Baby & Kids, baby shop Badung. Checkout Shopee himoonbabykids.`,
    sku: product.id,
    url: pageUrl,
    category: categoryLabel,
    brand: {
      "@type": "Brand",
      name: product.brand || siteConfig.name,
    },
    offers: offer,
  };
}
