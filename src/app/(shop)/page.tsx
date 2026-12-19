import Home from "@/views/Home";
import { getPublicCatalog } from "@/lib/catalog-server";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Casper Tissue Pakistan | Facial Tissue, Kitchen & Toilet Rolls",
  description:
    "Shop Casper facial tissue, kitchen rolls, and toilet rolls in Pakistan. Soft tissue with nationwide delivery and Cash on Delivery from Karachi.",
  path: "/",
  absoluteTitle: true,
});

export default async function HomePage() {
  const catalog = await getPublicCatalog();
  const initialProducts = catalog.status === "ok" ? catalog.products : undefined;
  const initialCategories = catalog.status === "ok" ? catalog.categories : undefined;

  return <Home initialProducts={initialProducts} initialCategories={initialCategories} />;
}
