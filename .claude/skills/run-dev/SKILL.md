---
name: run-dev
description: Khởi động storefront ShopGameTayCam (Next.js) để phát triển hoặc kiểm thử. Dùng khi cần chạy giao diện khách hoặc xác minh thay đổi frontend.
---

# Chạy storefront ShopGameTayCam (dev)

## Yêu cầu trước: backend API phải chạy
Storefront fetch dữ liệu từ API Laravel (**repo/service riêng**). Đảm bảo API chạy tại `API_URL`
(mặc định `http://localhost:8800/api`) — theo hướng dẫn của repo backend (`./vendor/bin/sail up -d`).

## Khởi động
```bash
cp .env.example .env.local      # nếu chưa có (đã trỏ API_URL về http://localhost:8800/api)
npm install                     # nếu chưa cài
npm run dev                     # http://localhost:3000
```
- Build production: `npm run build && npm run start`.
- Lint: `npm run lint` (Next 16 đã bỏ `next lint`, dùng ESLint trực tiếp).

## Xác minh nhanh
```bash
curl -s http://localhost:3000/ | head -c 300                                            # trang chủ render
curl -s http://localhost:3000/san-pham/<slug> | grep -E '<title>|application/ld\+json'  # SEO
```

## Sự cố thường gặp
- **Trang trống/không có sản phẩm**: kiểm tra backend API đang chạy và `API_URL` trong `.env.local` đúng cổng (8800).
- **Lỗi ảnh `next/image`**: host ảnh mới phải thêm vào `images.remotePatterns` trong `next.config.ts`.
- **`params`/`searchParams`**: là Promise ở Next 16 — phải `await`.
