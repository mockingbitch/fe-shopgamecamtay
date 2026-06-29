import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategory, getCategories } from "@/lib/api";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { ProductCard } from "@/components/ProductCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) return { title: "Không tìm thấy danh mục", robots: { index: false } };

  const title = category.meta_title ?? category.name;
  const description =
    category.meta_description ??
    category.description ??
    `${category.name} chính hãng tại ${siteConfig.name}. Đa dạng mẫu mã, giá tốt.`;
  const url = `/danh-muc/${category.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url: absoluteUrl(url) },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();

  const crumbs = [
    { name: "Trang chủ", url: "/" },
    { name: category.name, url: `/danh-muc/${category.slug}` },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-12">
      <Breadcrumbs items={crumbs} />
      <h1 className="font-display text-2xl font-black sm:text-3xl">
        <span className="text-gradient">{category.name}</span>
      </h1>
      {category.description && (
        <p className="mt-3 max-w-2xl text-muted">{category.description}</p>
      )}

      {category.products.length === 0 ? (
        <p className="mt-6 text-sm text-muted">Chưa có sản phẩm trong danh mục này.</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {category.products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
