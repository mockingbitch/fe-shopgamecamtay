/**
 * Cấu hình chung của site — dùng cho SEO (metadata, canonical, JSON-LD).
 * Đổi tên/mô tả thương hiệu ở đây, mọi nơi sẽ tự cập nhật.
 */
export const siteConfig = {
  name: "ShopGameTayCam",
  description:
    "Cửa hàng game & tay cầm chính hãng: máy Nintendo Switch, tay cầm, phụ kiện và game bản quyền. Giá tốt, bảo hành uy tín.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "vi_VN",
  currency: "VND",
} as const;

/** Định dạng giá tiền theo VND (vi-VN). */
export function formatPrice(value: number, currency: string = siteConfig.currency): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

/** Ghép path tương đối thành URL tuyệt đối (dùng cho canonical, OG, sitemap). */
export function absoluteUrl(path: string = ""): string {
  const base = siteConfig.url.replace(/\/$/, "");
  if (!path) return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
