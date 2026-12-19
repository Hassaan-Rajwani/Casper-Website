import { pageMetadata } from "@/lib/seo";
import Checkout from "@/views/Checkout";

export const metadata = pageMetadata({
  title: "Checkout",
  description:
    "Complete your Casper order with nationwide delivery in Pakistan and Cash on Delivery.",
  path: "/checkout",
  index: false,
});

export default function CheckoutPage() {
  return <Checkout />;
}
