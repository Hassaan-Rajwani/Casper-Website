import { pageMetadata } from "@/lib/seo";
import Cart from "@/views/Cart";

export const metadata = pageMetadata({
  title: "Your Cart",
  description: "Review the Casper products in your cart before checkout in Pakistan.",
  path: "/cart",
  index: false,
});

export default function CartPage() {
  return <Cart />;
}
