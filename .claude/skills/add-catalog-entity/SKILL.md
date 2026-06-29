---
name: add-catalog-entity
description: Hiển thị một thực thể catalog mới (vd Review, Coupon, Collection...) trên storefront ShopGameTayCam — type, fetch, trang Next.js chuẩn SEO. Phần backend (migration/model/API) làm ở repo backend.
---

# Thêm một entity catalog (frontend / storefront)

Giả định API ở **repo backend** đã có endpoint + Resource cho entity (vd `Review`). Nếu chưa, phối hợp để backend làm trước.

1. **Type + fetch** trong `src/lib/api.ts`:
   - Thêm `type Review` **khớp tuyệt đối** hình dạng JSON của `ReviewResource` (backend) — tên field, kiểu, nullable.
   - Thêm hàm `getReviews()` / `getReview(slug)` theo pattern sẵn có: dùng ISR (`next: { revalidate }`) và degrade an toàn (trả rỗng/null khi lỗi).
2. **Trang** (nếu có route mới): `src/app/.../page.tsx` (Server Component, `await params`):
   - `generateMetadata` đầy đủ (title/description/canonical/OG qua `absoluteUrl()`).
   - JSON-LD phù hợp (dùng `src/lib/jsonld.ts` + `<JsonLd>`), `<Breadcrumbs>` nếu phân cấp.
   - `notFound()` cho slug không tồn tại; `generateStaticParams` khi hợp lý.
   - Cập nhật `src/app/sitemap.ts` cho route mới.
3. **Hiển thị**: tái dùng `ProductCard`/`Breadcrumbs`; tiền tệ qua `formatPrice()`; ảnh qua `next/image` (thêm host vào `remotePatterns` nếu cần).

## Xác minh
- `npm run build` xanh; nếu có trang public, `npm run start` + `curl` kiểm tra metadata + JSON-LD; route có trong `sitemap.xml`.

## Nguyên tắc vàng
**Hợp đồng API (xuyên repo)**: `type` ở `src/lib/api.ts` (frontend) và `Resource` (repo backend) phải luôn khớp nhau. Field lệch → trang vỡ hoặc thiếu dữ liệu.
