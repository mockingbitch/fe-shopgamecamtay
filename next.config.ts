import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Xuất bản dạng "standalone" để đóng gói Docker tối giản: Next gom server.js +
  // chỉ những node_modules thực sự dùng vào .next/standalone (xem Dockerfile).
  output: "standalone",
  images: {
    // Cho phép tải ảnh từ backend Laravel (localhost) và ảnh mẫu picsum.
    // Lưu ý Next 16: dùng remotePatterns (images.domains đã deprecated).
    remotePatterns: [
      { protocol: "http", hostname: "localhost" },
      { protocol: "http", hostname: "127.0.0.1" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
    // Next 16 mặc định chặn tối ưu ảnh từ IP nội bộ. Bật cho môi trường dev
    // để hiển thị ảnh do Laravel phục vụ tại localhost. Cân nhắc tắt ở production.
    dangerouslyAllowLocalIP: true,
  },
};

export default nextConfig;
