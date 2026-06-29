import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/api";
import { formatPrice } from "@/lib/site";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/san-pham/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-neon/60 hover:shadow-[0_0_30px_-10px_var(--color-neon)]"
    >
      <div className="relative aspect-square overflow-hidden bg-surface-2">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">
            Chưa có ảnh
          </div>
        )}
        {product.on_sale && (
          <span className="absolute left-2 top-2 rounded-md bg-sale px-2 py-0.5 text-xs font-bold text-white shadow-[0_0_16px_-2px_var(--color-sale)]">
            SALE
          </span>
        )}
        {!product.in_stock && (
          <span className="absolute right-2 top-2 rounded-md border border-line bg-bg/80 px-2 py-0.5 text-xs font-semibold text-muted backdrop-blur">
            Hết hàng
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        {product.brand && (
          <span className="text-xs uppercase tracking-wider text-muted">
            {product.brand.name}
          </span>
        )}
        <h3 className="line-clamp-2 text-sm font-medium text-fg transition group-hover:text-neon">
          {product.name}
        </h3>
        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="font-display font-bold text-neon">
            {formatPrice(product.final_price)}
          </span>
          {product.on_sale && (
            <span className="text-xs text-muted line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
