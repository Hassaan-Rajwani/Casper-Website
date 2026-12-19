import { pageMetadata } from "@/lib/seo";
import OrderConfirmation from "@/views/OrderConfirmation";

export const metadata = pageMetadata({
  title: "Order Confirmation",
  description: "Your Casper order confirmation and delivery details.",
  path: "/order-confirmation",
  index: false,
});

export default function OrderConfirmationPage() {
  return <OrderConfirmation />;
}
