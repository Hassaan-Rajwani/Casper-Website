import { SITE_EMAIL } from "@/lib/site";

/** Public contact email. Env overrides the published Casper address. */
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
  process.env.NEXT_PUBLIC_ORDER_NOTIFICATION_EMAIL?.trim() ||
  SITE_EMAIL;
