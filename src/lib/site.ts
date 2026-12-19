export const SITE_URL = "https://www.casperofficial.pk";
export const SITE_NAME = "Casper";
export const SITE_PHONE_DISPLAY = "03128513901";
export const SITE_EMAIL = "caspertissue@gmail.com";
export const SITE_STREET = "Gulshan-e-Iqbal Block 3, near Patel Hospital";
export const SITE_LOCALITY = "Karachi";
export const SITE_COUNTRY = "PK";

const INDEXABLE_HOSTS = new Set(["www.casperofficial.pk", "casperofficial.pk"]);

export function hostnameFromHeader(value: string | null | undefined) {
  const raw = value?.split(",")[0]?.trim().toLowerCase() ?? "";
  return raw.replace(/:\d+$/, "");
}

export function isIndexableHost(hostHeader: string | null | undefined) {
  return INDEXABLE_HOSTS.has(hostnameFromHeader(hostHeader));
}

export const BRAND_LOGO = {
  src: "/images/logo.webp",
  width: 640,
  height: 398,
  alt: "Casper",
} as const;

export const HERO_IMAGE = {
  src: "/images/hero-bg.webp",
  width: 1591,
  height: 989,
  alt: "Stack of Casper facial tissue boxes",
} as const;

export const QUALITY_IMAGE = {
  src: "/images/quality-texture.webp",
  width: 1400,
  height: 764,
  alt: "Close up of soft Casper tissue",
} as const;
