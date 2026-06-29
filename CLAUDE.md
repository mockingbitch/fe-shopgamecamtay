@AGENTS.md

# ShopGameTayCam — Frontend (Next.js storefront)

Giao diện khách của web bán **game & tay cầm** (Nintendo, Switch, phụ kiện). Ưu tiên **SEO** và hiệu năng (Core Web Vitals).

> **Backend Laravel (API JSON + admin) là repo/service riêng** (ship độc lập). Repo này chỉ là storefront,
> fetch dữ liệu qua HTTP tại `API_URL` (mặc định `http://localhost:8800/api`). Điểm khớp nối duy nhất là
> **hợp đồng API** (xem bên dưới).

> ⚠️ **Next.js 16** có breaking changes so với 14/15. Trước khi viết code Next, đọc guide tương ứng
> trong `node_modules/next/dist/docs/01-app/` (đặc biệt `02-guides/upgrading/version-16.md`).

## Stack
- Next.js 16 (App Router) + React 19, TypeScript.
- Tailwind CSS v4 (cấu hình bằng CSS trong `src/app/globals.css`, **không** có `tailwind.config.js`).
- Lấy dữ liệu từ API Laravel qua `src/lib/api.ts` (server-side fetch + ISR).

## Quy ước quan trọng
- **Server Components mặc định.** Chỉ thêm `"use client"` khi cần tương tác trình duyệt (state, event).
  Mọi data fetching cho SEO phải ở Server Component.
- **`params`/`searchParams` là Promise** (Next 16) — luôn `await` chúng:
  `async function Page({ params }: { params: Promise<{ slug: string }> })`.
- **Fetch dữ liệu** chỉ qua các hàm trong `src/lib/api.ts`. Đặt ISR bằng `next: { revalidate }`
  (mặc định `DEFAULT_REVALIDATE = 300s`). Lỗi API phải degrade an toàn (trả rỗng/null), không làm sập build.
- **Ảnh** dùng `next/image`. Host mới phải thêm vào `images.remotePatterns` trong `next.config.ts`.
- **Tiền tệ**: dùng `formatPrice()` (VND) từ `src/lib/site.ts`. Không tự format, **không tính giá ở client**
  (giá là quyền của backend).

### ⚠️ Hợp đồng API là điểm khớp nối XUYÊN REPO
Type trong `src/lib/api.ts` phải **khớp tuyệt đối** hình dạng JSON của Resource ở repo backend.
Hai repo độc lập, không tự đồng bộ — cần field mới thì phối hợp để repo backend bổ sung Resource;
không tự suy đoán shape (lệch field → trang vỡ hoặc thiếu dữ liệu).

## SEO — BẮT BUỘC với mọi trang public
- Mỗi route export `metadata` (tĩnh) hoặc `generateMetadata` (động) với: `title`, `description`,
  `alternates.canonical`, `openGraph`. Dùng helper `absoluteUrl()` cho URL tuyệt đối.
- `meta_title` từ API là **phần riêng của trang**, KHÔNG kèm tên thương hiệu (layout tự thêm `| ShopGameTayCam`).
- **Trang sản phẩm** phải có JSON-LD `Product` (qua `productJsonLd` + `<JsonLd>`).
- Trang có điều hướng phân cấp phải có `<Breadcrumbs>` (kèm JSON-LD `BreadcrumbList`).
- `sitemap.ts` và `robots.ts` phải bao gồm route mới (sản phẩm/danh mục lấy động từ API).
- Dùng HTML ngữ nghĩa: 1 `<h1>`/trang, `<nav aria-label>`, thẻ heading theo thứ bậc.

## Cấu trúc
```
src/
├── app/
│   ├── layout.tsx            # metadata gốc, header/footer, Organization+WebSite JSON-LD
│   ├── page.tsx              # trang chủ (featured + danh mục)
│   ├── sitemap.ts, robots.ts # SEO routes
│   ├── san-pham/[slug]/      # chi tiết sản phẩm (JSON-LD Product)
│   └── danh-muc/[slug]/      # trang danh mục
├── components/               # ProductCard, Breadcrumbs, JsonLd, SiteHeader/Footer
└── lib/
    ├── api.ts                # client gọi API Laravel + types (khớp Resource backend)
    ├── site.ts               # siteConfig, formatPrice, absoluteUrl
    └── jsonld.ts             # bộ dựng Schema.org
```

## Lệnh
- `npm run dev` — chạy dev (http://localhost:3000). Cần backend API chạy ở http://localhost:8800.
- `npm run build && npm run start` — build & chạy production.
- `npm run lint` — ESLint (Next 16 đã bỏ `next lint`, dùng ESLint trực tiếp).
- Khởi động kèm điều kiện backend: skill `/run-dev`. Kiểm tra trước commit: skill `/check`.

## Biến môi trường (`.env.local`, mẫu ở `.env.example`)
- `NEXT_PUBLIC_SITE_URL` — URL site (metadata/sitemap/canonical), vd `http://localhost:3000`.
- `API_URL` — URL API Laravel cho fetch server-side (Server Component), vd `http://localhost:8800/api`.
- `NEXT_PUBLIC_API_URL` — URL API cho fetch phía client (trình duyệt); fallback của `API_URL`.

## Quy ước chung
- Trả lời, comment, nội dung hướng người dùng: **tiếng Việt**.
- Giá hiển thị qua `formatPrice()` (số nguyên VND). Chỉ biến `NEXT_PUBLIC_*` mới ra client bundle.
- Ưu tiên **tái sử dụng** component/helper sẵn có (`ProductCard`, `Breadcrumbs`, `lib/`) hơn viết mới.

## Git & commit
- Tạo nhánh riêng cho mỗi thay đổi (vd `feat/...`, `fix/...`); **chỉ commit/push khi được yêu cầu**.
- Trước khi commit, chạy "Định nghĩa hoàn thành" (skill `/check`).
- Commit message: **tiếng Việt**, ngắn gọn, thể mệnh lệnh.
- **Không commit `.env*.local`** (đã có trong `.gitignore`) hay secret nào.
- Cần field mới từ API → ghi chú để repo backend bổ sung Resource.

## Định nghĩa "hoàn thành"
- `npm run build` **xanh** (bắt lỗi TS + prerender) — skill `/check`.
- Trang public mới: có metadata + JSON-LD + nằm trong `sitemap.ts`.

## Agents & Skills có sẵn (.claude/)
| Khi cần | Agent | Skill |
|---------|-------|-------|
| Kiến trúc frontend, route, data fetching, ranh giới API | `architect` | — |
| Việc frontend: trang, component, tích hợp API | `nextjs-frontend` | `/add-catalog-entity` |
| Tối ưu/kiểm tra SEO | `seo-specialist` | `/seo-audit` |
| Review bug & bảo mật (storefront) | `code-reviewer` | — |
| Chạy storefront (npm) | — | `/run-dev` |
| Kiểm tra "hoàn thành" trước commit | — | `/check` |
