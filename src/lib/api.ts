/**
 * Client gọi API Laravel (server-side trong các Server Component).
 * - Tất cả hàm fetch đều dùng ISR qua `next: { revalidate }`.
 * - Lỗi mạng / 5xx -> trả về giá trị rỗng an toàn (trang vẫn render được,
 *   không làm sập build khi backend chưa chạy).
 */

const API_URL = (
  process.env.API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8800/api"
).replace(/\/$/, "");

/** Thời gian cache mặc định (giây) cho dữ liệu catalog. */
export const DEFAULT_REVALIDATE = 300;

export type Brand = { id: number; name: string; slug: string };
export type CategoryRef = { id: number; name: string; slug: string };

export type Product = {
  id: number;
  name: string;
  slug: string;
  sku: string | null;
  short_description: string | null;
  description: string | null;
  price: number;
  sale_price: number | null;
  final_price: number;
  on_sale: boolean;
  in_stock: boolean;
  stock: number;
  condition: "new" | "used";
  brand: Brand | null;
  category: CategoryRef | null;
  image_url: string | null;
  images: string[];
  specs: Record<string, string>;
  meta_title: string | null;
  meta_description: string | null;
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  products_count?: number;
  meta_title: string | null;
  meta_description: string | null;
};

export type Paginated<T> = {
  data: T[];
  meta: { current_page: number; last_page: number; total: number; per_page: number };
};

type QueryValue = string | number | boolean | undefined;
type FetchOpts = { revalidate?: number; query?: Record<string, QueryValue> };

async function apiGet<T>(path: string, opts: FetchOpts = {}): Promise<T | null> {
  const { revalidate = DEFAULT_REVALIDATE, query } = opts;
  const qs = query
    ? "?" +
      new URLSearchParams(
        Object.entries(query)
          .filter(([, v]) => v !== undefined)
          .map(([k, v]) => [k, String(v)] as [string, string]),
      ).toString()
    : "";
  try {
    const res = await fetch(`${API_URL}${path}${qs}`, {
      headers: { Accept: "application/json" },
      next: { revalidate },
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`API ${path} -> HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch (err) {
    console.error("[api] lỗi khi gọi", path, err);
    return null;
  }
}

const EMPTY_PAGE: Paginated<Product> = {
  data: [],
  meta: { current_page: 1, last_page: 1, total: 0, per_page: 0 },
};

export async function getProducts(query?: FetchOpts["query"]): Promise<Paginated<Product>> {
  return (await apiGet<Paginated<Product>>("/products", { query })) ?? EMPTY_PAGE;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const res = await getProducts({ featured: 1, per_page: 8 });
  return res.data;
}

export async function getProduct(slug: string): Promise<Product | null> {
  const res = await apiGet<{ data: Product }>(`/products/${encodeURIComponent(slug)}`);
  return res?.data ?? null;
}

export async function getCategories(): Promise<Category[]> {
  const res = await apiGet<{ data: Category[] }>("/categories");
  return res?.data ?? [];
}

export async function getCategory(
  slug: string,
): Promise<(Category & { products: Product[] }) | null> {
  const res = await apiGet<{ data: Category & { products: Product[] } }>(
    `/categories/${encodeURIComponent(slug)}`,
  );
  return res?.data ?? null;
}

/** Lấy toàn bộ slug sản phẩm — dùng cho sitemap & generateStaticParams. */
export async function getAllProductSlugs(): Promise<string[]> {
  const res = await getProducts({ per_page: 1000 });
  return res.data.map((p) => p.slug);
}
