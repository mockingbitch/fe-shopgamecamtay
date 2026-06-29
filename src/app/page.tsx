import Link from "next/link";
import { getFeaturedProducts, getCategories } from "@/lib/api";
import { ProductCard } from "@/components/ProductCard";

// ISR: trang chủ làm mới mỗi 5 phút.
export const revalidate = 300;

export default async function Home() {
  const [products, categories] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Hero — chủ đề Joy-Con: xanh (trái) / đỏ (phải) */}
      <section className="bg-grid relative overflow-hidden rounded-2xl border border-line bg-surface">
        {/* Quầng sáng đặc trưng Joy-Con */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-28 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-joy-blue/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-28 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-joy-red/25 blur-3xl"
        />

        <div className="relative grid items-center gap-10 px-6 py-14 sm:px-12 sm:py-16 lg:grid-cols-[1.1fr_1fr]">
          {/* Nội dung */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-3 py-1.5 text-xs font-medium uppercase tracking-widest text-muted">
              <span className="h-2 w-2 rounded-full bg-joy-blue shadow-[0_0_8px_var(--color-joy-blue)]" />
              <span className="h-2 w-2 rounded-full bg-joy-red shadow-[0_0_8px_var(--color-joy-red)]" />
              Joy-Con · Nintendo Switch
            </span>
            <h1 className="mt-5 max-w-2xl font-display text-3xl font-black leading-tight sm:text-5xl">
              Tay cầm <span className="text-joy-blue glow-blue">Joy-Con</span> &amp; máy{" "}
              <span className="text-joy-red glow-red">Nintendo Switch</span> chính hãng
            </h1>
            <p className="mt-4 max-w-xl text-muted">
              Joy-Con xanh–đỏ, máy Switch, phụ kiện và game bản quyền — giá tốt, bảo hành uy tín.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#san-pham-noi-bat"
                className="rounded-lg bg-joy-blue px-6 py-3 font-display font-bold text-bg transition hover:shadow-[0_0_30px_-4px_var(--color-joy-blue)]"
              >
                Khám phá ngay
              </a>
              {categories[0] && (
                <Link
                  href={`/danh-muc/${categories[0].slug}`}
                  className="rounded-lg border border-joy-red/60 bg-joy-red/10 px-6 py-3 font-display font-bold text-joy-red transition hover:bg-joy-red/20 hover:shadow-[0_0_30px_-6px_var(--color-joy-red)]"
                >
                  {categories[0].name}
                </Link>
              )}
            </div>
          </div>

          {/* Minh hoạ cặp Joy-Con (vẽ bằng SVG, ẩn trên màn nhỏ) */}
          <div className="hidden justify-center lg:flex">
            <svg
              viewBox="0 0 380 300"
              className="animate-joy-float w-full max-w-sm"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="jcBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#2ad6f5" />
                  <stop offset="1" stopColor="#00a3c4" />
                </linearGradient>
                <linearGradient id="jcRed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ff6a52" />
                  <stop offset="1" stopColor="#e22a16" />
                </linearGradient>
                <filter id="jcGlowB" x="-50%" y="-50%" width="200%" height="200%">
                  <feDropShadow dx="0" dy="0" stdDeviation="9" floodColor="#00c3e3" floodOpacity="0.75" />
                </filter>
                <filter id="jcGlowR" x="-50%" y="-50%" width="200%" height="200%">
                  <feDropShadow dx="0" dy="0" stdDeviation="9" floodColor="#ff3c28" floodOpacity="0.75" />
                </filter>
              </defs>

              {/* Joy-Con trái (xanh) — analog ở trên, cụm hướng ở dưới */}
              <g transform="translate(120 150) rotate(-8)" filter="url(#jcGlowB)">
                <rect x="-38" y="-105" width="76" height="210" rx="30" fill="url(#jcBlue)" stroke="#cdf5ff" strokeOpacity="0.25" strokeWidth="1.5" />
                <rect x="-30" y="-96" width="38" height="78" rx="19" fill="#ffffff" opacity="0.08" />
                <rect x="31" y="-70" width="6" height="140" rx="3" fill="#070710" opacity="0.4" />
                <circle cx="0" cy="-55" r="20" fill="#0c1220" />
                <circle cx="0" cy="-55" r="13" fill="#1f2a3d" />
                <circle cx="-4" cy="-59" r="4" fill="#3a4a63" opacity="0.85" />
                <circle cx="0" cy="18" r="7" fill="#0c1220" />
                <circle cx="0" cy="62" r="7" fill="#0c1220" />
                <circle cx="-22" cy="40" r="7" fill="#0c1220" />
                <circle cx="22" cy="40" r="7" fill="#0c1220" />
                <rect x="6" y="-92" width="16" height="4" rx="2" fill="#0c1220" />
              </g>

              {/* Joy-Con phải (đỏ) — 4 nút ABXY ở trên, analog ở dưới */}
              <g transform="translate(260 150) rotate(8)" filter="url(#jcGlowR)">
                <rect x="-38" y="-105" width="76" height="210" rx="30" fill="url(#jcRed)" stroke="#ffd9d2" strokeOpacity="0.25" strokeWidth="1.5" />
                <rect x="-8" y="-96" width="38" height="78" rx="19" fill="#ffffff" opacity="0.08" />
                <rect x="-37" y="-70" width="6" height="140" rx="3" fill="#070710" opacity="0.4" />
                <circle cx="0" cy="-72" r="8" fill="#0c1220" />
                <circle cx="0" cy="-38" r="8" fill="#0c1220" />
                <circle cx="-22" cy="-55" r="8" fill="#0c1220" />
                <circle cx="22" cy="-55" r="8" fill="#0c1220" />
                <circle cx="0" cy="48" r="20" fill="#0c1220" />
                <circle cx="0" cy="48" r="13" fill="#2a1f24" />
                <circle cx="-4" cy="44" r="4" fill="#5a3a3f" opacity="0.85" />
                <rect x="-22" y="-92" width="16" height="4" rx="2" fill="#0c1220" />
                <rect x="-16" y="-98" width="4" height="16" rx="2" fill="#0c1220" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* Danh mục */}
      {categories.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold tracking-tight">
            <span className="text-gradient">Danh mục</span> nổi bật
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/danh-muc/${c.slug}`}
                className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted transition hover:border-neon/60 hover:text-neon hover:shadow-[0_0_20px_-8px_var(--color-neon)]"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Sản phẩm nổi bật */}
      <section id="san-pham-noi-bat" className="mt-12 scroll-mt-24">
        <h2 className="font-display text-xl font-bold tracking-tight">
          <span className="text-gradient">Sản phẩm</span> nổi bật
        </h2>
        {products.length === 0 ? (
          <p className="mt-4 text-sm text-muted">
            Chưa có sản phẩm. Hãy thêm sản phẩm trong trang admin (<code className="font-mono text-neon">/admin</code>) và chạy seeder.
          </p>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
