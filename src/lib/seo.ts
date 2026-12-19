import type { Metadata } from "next";
import { clampMetaText, visitorProductDescription } from "@/lib/catalog-filters";
import {
  BRAND_LOGO,
  SITE_COUNTRY,
  SITE_EMAIL,
  SITE_LOCALITY,
  SITE_NAME,
  SITE_PHONE_DISPLAY,
  SITE_STREET,
  SITE_URL,
} from "@/lib/site";
import type { Product } from "@/lib/store-types";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  absoluteTitle?: boolean;
};

const shareImage = {
  url: BRAND_LOGO.src,
  width: BRAND_LOGO.width,
  height: BRAND_LOGO.height,
  alt: "Casper logo",
};

export function pageMetadata({
  title,
  description,
  path,
  index = true,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_PK",
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [BRAND_LOGO.src],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}${BRAND_LOGO.src}`,
    image: `${SITE_URL}${BRAND_LOGO.src}`,
    email: SITE_EMAIL,
    telephone: SITE_PHONE_DISPLAY,
    currenciesAccepted: "PKR",
    paymentAccepted: "Cash",
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_STREET,
      addressLocality: SITE_LOCALITY,
      addressCountry: SITE_COUNTRY,
    },
    openingHours: "Mo-Sa 09:00-18:00",
    inLanguage: "en-PK",
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function productJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: visitorProductDescription(product),
    sku: `casper-${product.id}`,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    image: [`${SITE_URL}${BRAND_LOGO.src}`],
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/products/${product.id}`,
      priceCurrency: "PKR",
      price: product.price.toFixed(2),
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: SITE_NAME,
      },
    },
  };
}

export function productMetaDescription(product: Product) {
  const summary = visitorProductDescription(product);
  const price = ` Rs. ${Math.round(product.price)}.`;
  return `${clampMetaText(summary, 160 - price.length)}${price}`;
}
