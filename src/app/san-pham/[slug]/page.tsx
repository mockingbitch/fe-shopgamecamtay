import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProduct, getAllProductSlugs } from "@/lib/api";
import { formatPrice, absoluteUrl, siteConfig } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { productJsonLd } from "@/lib/jsonld";
import { Breadcrumbs } from "@/components/Breadcrumbs";

// ISR: làm mới mỗi 5 phút. Cho phép slug ngoài danh sách prebuild (dynamicParams mặc định = true).
export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

// Prebuild các trang sản phẩm sẵn có để SEO/tốc độ tốt nhất.
export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Không tìm thấy sản phẩm", robots: { index: false } };

  const title = product.meta_title ?? product.name;
  const description =
    product.meta_description ??
    product.short_description ??
    `Mua ${product.name} chính hãng tại ${siteConfig.name}. Giá tốt, bảo hành uy tín.`;
  const url = `/san-pham/${product.slug}`;
  const images = product.image_url ? [{ url: product.image_url }] : undefined;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description,
      url: absoluteUrl(url),
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: product.image_url ? [product.image_url] : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const crumbs = [
    { name: "Trang chủ", url: "/" },
    ...(product.category
      ? [{ name: product.category.name, url: `/danh-muc/${product.category.slug}` }]
      : []),
    { name: product.name, url: `/san-pham/${product.slug}` },
  ];

  const specEntries = Object.entries(product.specs ?? {});

  return (
    <div className="mx-auto max-w-6xl px-4 pb-12">
      <Breadcrumbs items={crumbs} />
      {/* Structured data cho rich result của Google */}
      <JsonLd data={productJsonLd(product)} />

      <div className="mt-2 grid gap-8 md:grid-cols-2">
        {/* Ảnh */}
        <div className="relative aspect-square overflow-hidden rounded-xl border border-line bg-surface">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted">
              Chưa có ảnh
            </div>
          )}
          {product.on_sale && (
            <span className="absolute left-3 top-3 rounded-md bg-sale px-2.5 py-1 text-xs font-bold text-white shadow-[0_0_18px_-2px_var(--color-sale)]">
              SALE
            </span>
          )}
        </div>

        {/* Thông tin */}
        <div>
          {product.brand && (
            <p className="text-sm uppercase tracking-wider text-muted">{product.brand.name}</p>
          )}
          <h1 className="mt-1 font-display text-2xl font-black sm:text-3xl">{product.name}</h1>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl font-black text-neon glow-cyan sm:text-4xl">
              {formatPrice(product.final_price)}
            </span>
            {product.on_sale && (
              <span className="text-lg text-muted line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <span className="rounded-full border border-line bg-surface px-3 py-1 text-muted">
              {product.condition === "used" ? "Đã qua sử dụng" : "Mới"}
            </span>
            <span
              className={`rounded-full border px-3 py-1 ${
                product.in_stock
                  ? "border-success/40 bg-success/10 text-success"
                  : "border-sale/40 bg-sale/10 text-sale"
              }`}
            >
              {product.in_stock ? "Còn hàng" : "Hết hàng"}
            </span>
            {product.sku && (
              <span className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-muted">
                SKU: {product.sku}
              </span>
            )}
          </div>

          {product.short_description && (
            <p className="mt-5 text-muted">{product.short_description}</p>
          )}

          <button
            type="button"
            disabled={!product.in_stock}
            className="mt-7 w-full rounded-lg bg-gradient-to-r from-neon to-neon-2 px-6 py-3.5 font-display font-bold text-bg transition hover:shadow-[0_0_30px_-4px_var(--color-neon)] disabled:cursor-not-allowed disabled:from-surface-2 disabled:to-surface-2 disabled:text-muted disabled:shadow-none sm:w-auto"
          >
            {product.in_stock ? "🛒 Thêm vào giỏ" : "Tạm hết hàng"}
          </button>

          {/* Thông số kỹ thuật */}
          {specEntries.length > 0 && (
            <div className="mt-8">
              <h2 className="font-display text-lg font-bold">Thông số kỹ thuật</h2>
              <dl className="mt-3 divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
                {specEntries.map(([key, value]) => (
                  <div key={key} className="flex justify-between gap-4 px-4 py-2.5 text-sm">
                    <dt className="text-muted">{key}</dt>
                    <dd className="text-right font-medium text-fg">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {/* Mô tả chi tiết */}
      {product.description && (
        <section className="mt-12">
          <h2 className="font-display text-lg font-bold">
            <span className="text-gradient">Mô tả</span> sản phẩm
          </h2>
          <div className="mt-3 max-w-none whitespace-pre-line leading-relaxed text-muted">
            {product.description}
          </div>
        </section>
      )}
    </div>
  );
}
