import type { Category, Product } from "@/lib/store-types";

const CATEGORY_ALIASES: Record<string, string> = {
  facial: "tissue",
  "facial-tissue": "tissue",
  tissues: "tissue",
};

export type CategoryResolution = {
  status: "all" | "category" | "products" | "unavailable";
  categoryId: string;
  label: string;
  productIds: number[];
};

function titleFromId(id: string) {
  return id
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function resolveCatalogCategory(
  requested: string,
  categories: Category[],
  products: Product[],
): CategoryResolution {
  const value = requested.trim().toLowerCase();
  if (!value || value === "all") {
    return { status: "all", categoryId: "", label: "All Products", productIds: [] };
  }

  const categoryById = new Map(categories.map((category) => [category.id, category]));
  const productCategoryIds = new Set(
    products.map((product) => product.category).filter(Boolean),
  );

  const asCategory = (id: string): CategoryResolution | null => {
    if (!categoryById.has(id) && !productCategoryIds.has(id)) {
      return null;
    }

    return {
      status: "category",
      categoryId: id,
      label: categoryById.get(id)?.name || titleFromId(id),
      productIds: [],
    };
  };

  const direct = asCategory(value);
  if (direct) {
    return direct;
  }

  const alias = CATEGORY_ALIASES[value];
  if (alias) {
    const aliased = asCategory(alias);
    if (aliased) {
      return aliased;
    }
  }

  const matches = products.filter((product) => {
    const haystack = `${product.name} ${product.category}`.toLowerCase();
    return haystack.includes(value);
  });

  if (matches.length > 0) {
    return {
      status: "products",
      categoryId: value,
      label: value === "kitchen" ? "Kitchen Roll" : titleFromId(value),
      productIds: matches.map((product) => product.id),
    };
  }

  return { status: "unavailable", categoryId: "", label: "All Products", productIds: [] };
}

export function visitorProductDescription(
  product: Pick<Product, "name" | "description" | "category">,
) {
  const name = product.name.trim() || "Casper product";
  const description = product.description.trim();
  if (description && description.toLowerCase() !== name.toLowerCase()) {
    return description;
  }

  if (product.category === "cosmetics") {
    return `${name} from Casper for everyday personal care in Pakistan, with nationwide delivery and Cash on Delivery.`;
  }

  return `${name} from Casper. Soft tissue with nationwide delivery and Cash on Delivery across Pakistan.`;
}

export function clampMetaText(value: string, max: number) {
  if (value.length <= max) {
    return value;
  }

  const cut = value.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim();
}
