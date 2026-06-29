---
name: seo-audit
description: Audit SEO cho một trang (sản phẩm/danh mục/trang chủ) của ShopGameTayCam — kiểm tra metadata, JSON-LD, canonical, sitemap, hiệu năng. Dùng khi cần rà soát hoặc cải thiện SEO của một URL cụ thể.
---

# Quy trình audit SEO một trang

## Bước 1 — Lấy HTML đã render
```bash
npm run build && (PORT=3000 npm run start &)   # chờ "Ready"
HTML=$(curl -s http://localhost:3000/<đường-dẫn>)             # vd /san-pham/<slug>
```

## Bước 2 — Checklist (đánh dấu đạt / cần sửa)
- [ ] **Title**: `echo "$HTML" | grep -oE '<title>[^<]*</title>'` — duy nhất, đúng ý đồ, **không lặp** tên thương hiệu (layout tự thêm `| ShopGameTayCam`).
- [ ] **Description**: có `<meta name="description">`, ≤ ~160 ký tự, có từ khoá mua hàng.
- [ ] **Canonical**: có `<link rel="canonical">` trỏ URL tuyệt đối đúng.
- [ ] **OpenGraph/Twitter**: có `og:title`, `og:description`, `og:image`, `twitter:card`.
- [ ] **JSON-LD**: `echo "$HTML" | grep -o 'application/ld+json' | wc -l`. Trang sản phẩm phải có `"@type":"Product"` + `"@type":"Offer"` (price VND, availability, itemCondition) và `"@type":"BreadcrumbList"`.
- [ ] **Heading**: đúng 1 `<h1>`, phân cấp hợp lý.
- [ ] **Ảnh**: dùng `next/image`, có `alt` ý nghĩa.
- [ ] **Sitemap/robots**: URL có trong `curl -s http://localhost:3000/sitemap.xml`; `/robots.txt` không chặn nhầm.

## Bước 3 — Sửa (nếu cần)
- Thiếu/sai metadata → sửa `generateMetadata` của route (`src/app/.../page.tsx`).
- Thiếu structured data → dùng helper `src/lib/jsonld.ts` + `<JsonLd>`.
- Thiếu dữ liệu nguồn (`meta_title`/`meta_description`) → bổ sung ở **repo backend** (model/migration/Resource/Filament) rồi đồng bộ type ở `src/lib/api.ts`.
- Sau khi sửa: build + curl lại để xác nhận.

## Bước 4 — Báo cáo
Liệt kê từng mục **đạt / cần sửa**, kèm đề xuất cụ thể và file liên quan. Cân nhắc giao agent `seo-specialist` cho audit sâu.
