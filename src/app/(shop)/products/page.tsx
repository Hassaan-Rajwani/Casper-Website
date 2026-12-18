import { Suspense } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublicCatalog } from "@/lib/catalog-server";
import { resolveCatalogCategory } from "@/lib/catalog-filters";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Products from "@/views/Products";

type ProductsPageProps = {
  searchParams: Promise<{
    category?: string;
    search?: string;
    sort?: string;
  }>;
};

export async function generateMetadata({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const category = params.category?.trim().toLowerCase() ?? "";
  const catalog = await getPublicCatalog();
  const resolution = resolveCatalogCategory(category, catalog.categories, catalog.products);

  if (resolution.status === "category" && resolution.categoryId === "tissue") {
    return pageMetadata({
      title: "Casper Facial Tissue Pakistan",
      description:
        "Shop Casper facial tissue in Pakistan. Soft tissue for home and office with nationwide delivery and Cash on Delivery.",
      path: "/products?category=tissue",
    });
  }

  if (resolution.categoryId === "kitchen") {
    return pageMetadata({
      title: "Casper Kitchen Roll Pakistan",
      description:
        "Buy Casper kitchen rolls in Pakistan. Absorbent kitchen tissue with nationwide delivery and Cash on Delivery.",
      path: "/products?category=kitchen",
    });
  }

  if (resolution.status === "category" && resolution.categoryId === "cosmetics") {
    return pageMetadata({
      title: "Casper Neem Soap and Petroleum Jelly",
      description:
        "Shop Casper neem soap and petroleum jelly in Pakistan. Everyday care with nationwide delivery and Cash on Delivery.",
      path: "/products?category=cosmetics",
    });
  }

  return pageMetadata({
    title: "Shop Casper Tissue and Home Care",
    description:
      "Browse Casper facial tissue, kitchen rolls, toilet rolls, neem soap, and petroleum jelly. PKR prices with delivery across Pakistan.",
    path: "/products",
  });
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const catalog = await getPublicCatalog();
  const category = params.category ?? "";
  const resolution = resolveCatalogCategory(category, catalog.categories, catalog.products);
  const crumbLabel =
    resolution.status === "all" || resolution.status === "unavailable"
      ? "Products"
      : resolution.label;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          ...(crumbLabel === "Products" ? [] : [{ name: crumbLabel, path: `/products?category=${encodeURIComponent(category || resolution.categoryId)}` }]),
        ])}
      />
      <Suspense fallback={null}>
        <Products
          initialProducts={catalog.status === "ok" ? catalog.products : undefined}
          initialCategories={catalog.status === "ok" ? catalog.categories : undefined}
          initialCategory={category}
          initialSearch={params.search ?? ""}
          initialSort={params.sort ?? "featured"}
        />
      </Suspense>
    </>
  );
}
