/**
 * Bộ dựng dữ liệu có cấu trúc (Schema.org JSON-LD) — yếu tố SEO quan trọng
 * giúp Google hiển thị rich result (giá, tình trạng còn hàng, breadcrumb...).
 */
import type { Product } from "./api";
import { siteConfig, absoluteUrl } from "./site";

/** Schema Product + Offer cho trang chi tiết sản phẩm. */
export function productJsonLd(product: Product) {
  const images = product.images?.length
    ? product.images
    : product.image_url
      ? [product.image_url]
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description:
      product.short_description ?? product.description ?? product.meta_description ?? undefined,
    sku: product.sku ?? undefined,
    image: images,
    brand: product.brand ? { "@type": "Brand", name: product.brand.name } : undefined,
    category: product.category?.name,
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/san-pham/${product.slug}`),
      priceCurrency: siteConfig.currency,
      price: product.final_price,
      availability: product.in_stock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition:
        product.condition === "used"
          ? "https://schema.org/UsedCondition"
          : "https://schema.org/NewCondition",
    },
  };
}

/** Schema BreadcrumbList. `items` dùng path tương đối (sẽ được chuyển sang URL tuyệt đối). */
export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

/** Schema Organization — đặt 1 lần ở layout gốc. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };
}

/** Schema WebSite + ô tìm kiếm (sitelinks searchbox). */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "vi-VN",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/tim-kiem?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}
