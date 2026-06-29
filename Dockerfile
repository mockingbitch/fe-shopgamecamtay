# syntax=docker/dockerfile:1
#
# Image production cho storefront Next.js 16 (App Router) của ShopGameTayCam.
# Dùng output "standalone" (xem next.config.ts) -> image gọn, chạy bằng `node server.js`.
#
# Build:  docker build -t shopgametaycam/frontend:latest .
# Chạy :  docker run -p 3000:3000 shopgametaycam/frontend:latest
# (thường chạy qua compose.yaml — xem file đó.)

# ---- Base: Node 22 LTS trên Alpine (Next 16 yêu cầu Node >= 20.9) ----
FROM node:22-alpine AS base
# libc6-compat: một số phụ thuộc native cần glibc shim trên Alpine.
RUN apk add --no-cache libc6-compat
WORKDIR /app

# ---- dev: server phát triển CÓ hot reload (HMR). Dùng với compose.dev.yaml ----
# Image chỉ chứa node_modules (cài bằng musl của Alpine); mã nguồn được mount
# qua bind mount lúc chạy -> sửa file là trang tự cập nhật.
FROM base AS dev
ENV NODE_ENV=development
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
EXPOSE 3000
# `next dev` mặc định lắng nghe 0.0.0.0 nên truy cập được từ ngoài container.
CMD ["npm", "run", "dev"]

# ---- deps: cài node_modules từ lockfile (cache tốt khi chỉ đổi source) ----
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

# ---- builder: biên dịch Next ----
FROM base AS builder
# ⚠️ Biến NEXT_PUBLIC_* được NỘI TUYẾN vào bundle JS lúc build -> phải có MẶT Ở ĐÂY,
# truyền qua build-arg. Đổi giá trị sau khi build sẽ KHÔNG có tác dụng phía trình duyệt.
ARG NEXT_PUBLIC_SITE_URL=http://localhost:3000
ARG NEXT_PUBLIC_API_URL=http://localhost:8800/api
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Backend thường CHƯA chạy lúc build image -> api.ts degrade an toàn (trả rỗng),
# build vẫn xanh; dữ liệu thật được nạp lại qua ISR khi container chạy (API_URL runtime).
RUN npm run build

# ---- runner: image cuối, chỉ chứa output standalone ----
FROM base AS runner
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Chạy bằng user không phải root cho an toàn.
RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs

# public/ (ảnh tĩnh, favicon...) và output standalone + asset .next/static.
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

# server.js do Next sinh ra trong bản standalone.
CMD ["node", "server.js"]
