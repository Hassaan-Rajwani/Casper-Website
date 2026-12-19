import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublicCatalog, getPublicProduct } from "@/lib/catalog-server";
import { breadcrumbJsonLd, pageMetadata, productJsonLd, productMetaDescription } from "@/lib/seo";
import ProductDetail from "@/views/ProductDetail";

export const revalidate = 300;

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

function parseProductId(id: string) {
  if (!/^\d+$/.test(id)) {
    return null;
  }

  const productId = Number(id);
  if (!Number.isInteger(productId) || productId <= 0) {
    return null;
  }

  return productId;
}

export async function generateStaticParams() {
  const catalog = await getPublicCatalog();
  if (catalog.status !== "ok") {
    return [];
  }

  return catalog.products.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  const productId = parseProductId(id);
  if (!productId) {
    return {
      title: { absolute: "Product not found | Casper" },
      robots: { index: false, follow: false },
    };
  }

  const result = await getPublicProduct(productId);
  if (result.status === "missing") {
    return {
      title: { absolute: "Product not found | Casper" },
      robots: { index: false, follow: false },
    };
  }

  if (result.status !== "ok" || !result.product) {
    return pageMetadata({
      title: "Casper Product",
      description: "Shop Casper facial tissue, kitchen rolls, and home care products in Pakistan.",
      path: `/products/${productId}`,
    });
  }

  return pageMetadata({
    title: result.product.name,
    description: productMetaDescription(result.product),
    path: `/products/${result.product.id}`,
  });
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  const productId = parseProductId(id);
  if (!productId) {
    notFound();
  }

  const result = await getPublicProduct(productId);
  if (result.status === "missing") {
    notFound();
  }

  const product = result.product;

  return (
    <>
      {product ? (
        <>
          <JsonLd data={breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: product.name, path: `/products/${product.id}` },
          ])} />
          <JsonLd data={productJsonLd(product)} />
        </>
      ) : null}
      <ProductDetail initialProduct={product ?? undefined} />
    </>
  );
}
