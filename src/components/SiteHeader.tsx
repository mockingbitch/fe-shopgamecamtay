import Link from "next/link";
import { getCategories } from "@/lib/api";
import { siteConfig } from "@/lib/site";

/** Header + thanh điều hướng danh mục (lấy động từ API, degrade an toàn nếu API lỗi). */
export async function SiteHeader() {
  const categories = await getCategories();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-xl">
      {/* Vạch neon mảnh trên cùng cho cảm giác "máy chơi game". */}
      <div className="h-0.5 w-full bg-gradient-to-r from-neon via-neon-2 to-magenta" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3.5">
        <Link
          href="/"
          className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight"
        >
          <span className="text-xl transition-transform group-hover:scale-110">🎮</span>
          <span className="text-gradient">{siteConfig.name}</span>
        </Link>

        <nav
          aria-label="Danh mục"
          className="hidden flex-wrap items-center gap-1 text-sm md:flex"
        >
          {categories.slice(0, 6).map((c) => (
            <Link
              key={c.id}
              href={`/danh-muc/${c.slug}`}
              className="rounded-md px-3 py-1.5 font-medium text-muted transition hover:bg-surface-2 hover:text-neon"
            >
              {c.name}
            </Link>
          ))}
        </nav>

        {/* CTA tĩnh — giỏ hàng (tương tác đầy đủ sẽ bổ sung khi có API giỏ). */}
        <Link
          href="/"
          aria-label="Giỏ hàng"
          className="border-gradient relative rounded-lg bg-surface px-3 py-1.5 text-sm font-semibold text-fg transition hover:text-neon hover:shadow-[0_0_24px_-6px_var(--color-neon)]"
        >
          🛒 <span className="hidden sm:inline">Giỏ hàng</span>
        </Link>
      </div>
    </header>
  );
}
