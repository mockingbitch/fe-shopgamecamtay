---
name: check
description: Chạy "Định nghĩa hoàn thành" của storefront ShopGameTayCam — build Next.js phải xanh (bắt lỗi TS + prerender) — trước khi commit/PR.
---

# Kiểm tra "hoàn thành" trước khi commit (frontend)

## Build phải xanh (bắt lỗi TS + prerender)
```bash
npm run build
```
- Muốn báo lỗi sớm hơn: `npx tsc --noEmit` (kiểm type) + `npm run lint` (ESLint). Nhưng `npm run build` mới là gate cuối.
- Build có thể chạy khi backend API chưa sẵn sàng → `src/lib/api.ts` đã degrade an toàn (trả rỗng), build vẫn phải xanh.

## SEO (trang public)
- Nếu thêm/sửa trang public: `npm run start` rồi `curl` kiểm tra `<title>`, canonical, JSON-LD; route mới có trong `src/app/sitemap.ts`.

## Hợp đồng API (xuyên repo)
- Nếu cần field mới từ API, xác nhận type trong `src/lib/api.ts` khớp Resource ở **repo backend**; nêu rõ field cần backend bổ sung.

## Báo cáo
Tóm tắt: build xanh/đỏ, lỗi cụ thể (kèm file/dòng) nếu có. Chỉ kết luận "hoàn thành" khi build xanh.
