import { cache } from "react";
import type { Category, Product } from "@/lib/store-types";

const REVALIDATE_SECONDS = 300;
const FIRESTORE_PROJECT_ID =
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim() || "casper-19ac6";

export type PublicCatalog = {
  status: "ok" | "unavailable";
  products: Product[];
  categories: Category[];
};

type FirestoreValue = Record<string, unknown>;

function fromFirestoreValue(value: FirestoreValue | undefined): unknown {
  if (!value) {
    return undefined;
  }

  if ("stringValue" in value) return value.stringValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return Number(value.doubleValue);
  if ("booleanValue" in value) return Boolean(value.booleanValue);
  if ("nullValue" in value) return null;
  if ("timestampValue" in value) return value.timestampValue;

  if ("arrayValue" in value) {
    const values =
      (value.arrayValue as { values?: FirestoreValue[] } | undefined)?.values ?? [];
    return values.map((entry) => fromFirestoreValue(entry));
  }

  if ("mapValue" in value) {
    const fields =
      (value.mapValue as { fields?: Record<string, FirestoreValue> } | undefined)?.fields ??
      {};
    return Object.fromEntries(
      Object.entries(fields).map(([key, entry]) => [key, fromFirestoreValue(entry)]),
    );
  }

  return undefined;
}

function decodeFields(document: { fields?: Record<string, FirestoreValue> }) {
  const fields = document.fields ?? {};
  return Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, fromFirestoreValue(value)]),
  ) as Record<string, unknown>;
}

function documentId(name: string) {
  return decodeURIComponent(name.split("/").pop() ?? name);
}

async function listCollection(collectionName: string, fieldPaths: string[]) {
  const documents: Array<{ id: string; data: Record<string, unknown> }> = [];
  let pageToken = "";

  for (let page = 0; page < 20; page += 1) {
    const url = new URL(
      `https://firestore.googleapis.com/v1/projects/${FIRESTORE_PROJECT_ID}/databases/(default)/documents/${collectionName}`,
    );

    for (const field of fieldPaths) {
      url.searchParams.append("mask.fieldPaths", field);
    }
    url.searchParams.set("pageSize", "100");
    if (pageToken) {
      url.searchParams.set("pageToken", pageToken);
    }

    const response = await fetch(url, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      throw new Error(`Firestore ${collectionName} request failed (${response.status})`);
    }

    const payload = (await response.json()) as {
      documents?: Array<{ name?: string; fields?: Record<string, FirestoreValue> }>;
      nextPageToken?: string;
    };

    for (const document of payload.documents ?? []) {
      documents.push({
        id: documentId(String(document.name ?? "")),
        data: decodeFields(document),
      });
    }

    pageToken = payload.nextPageToken ?? "";
    if (!pageToken) {
      break;
    }
  }

  return documents;
}

function toNumber(value: unknown, fallback = 0) {
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function mapProduct(id: string, data: Record<string, unknown>): Product | null {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }

  const name = String(data.name ?? "").trim();
  if (!name) {
    return null;
  }

  const original = data.originalPrice;
  return {
    id: numericId,
    name,
    description: String(data.description ?? ""),
    price: toNumber(data.price),
    originalPrice:
      original === null || original === undefined || original === "" ? null : toNumber(original),
    imageUrl: "",
    category: String(data.category ?? "").trim(),
    stock: toNumber(data.stock),
    reviewCount: toNumber(data.reviewCount),
    rating: toNumber(data.reviewCount) > 0 ? toNumber(data.rating) : 0,
    isNew: Boolean(data.isNew),
    isBestseller: Boolean(data.isBestseller),
  };
}

function mapCategory(id: string, data: Record<string, unknown>): Category | null {
  const categoryId = String(data.id ?? id)
    .trim()
    .toLowerCase();
  if (!categoryId) {
    return null;
  }

  return {
    id: categoryId,
    name: String(data.name ?? categoryId).trim() || categoryId,
    icon: String(data.icon ?? "leaf").trim() || "leaf",
  };
}

async function loadPublicCatalog(): Promise<PublicCatalog> {
  try {
    const [productDocs, categoryDocs] = await Promise.all([
      listCollection("products", [
        "name",
        "description",
        "price",
        "originalPrice",
        "category",
        "stock",
        "rating",
        "reviewCount",
        "isNew",
        "isBestseller",
      ]),
      listCollection("categories", ["id", "name", "icon"]),
    ]);

    const products = productDocs
      .map((doc) => mapProduct(doc.id, doc.data))
      .filter((product): product is Product => Boolean(product))
      .sort((left, right) => left.id - right.id);

    const categories = categoryDocs
      .map((doc) => mapCategory(doc.id, doc.data))
      .filter((category): category is Category => Boolean(category))
      .sort((left, right) => left.name.localeCompare(right.name));

    return { status: "ok", products, categories };
  } catch (error) {
    console.error("Public catalog is unavailable.", error);
    return { status: "unavailable", products: [], categories: [] };
  }
}

export const getPublicCatalog = cache(loadPublicCatalog);

export async function getPublicProduct(productId: number) {
  const catalog = await getPublicCatalog();
  if (catalog.status !== "ok") {
    return { status: "unavailable" as const, product: null };
  }

  const product = catalog.products.find((item) => item.id === productId) ?? null;
  if (!product) {
    return { status: "missing" as const, product: null };
  }

  return { status: "ok" as const, product };
}
