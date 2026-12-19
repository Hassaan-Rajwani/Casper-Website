import { Suspense } from "react";
import { pageMetadata } from "@/lib/seo";
import MyOrders from "@/views/MyOrders";

export const metadata = pageMetadata({
  title: "My Orders",
  description: "Look up your Casper orders and delivery updates.",
  path: "/my-orders",
  index: false,
});

export default function MyOrdersPage() {
  return (
    <Suspense fallback={null}>
      <MyOrders />
    </Suspense>
  );
}
