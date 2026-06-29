/**
 * Nhúng JSON-LD vào trang. Dùng cho structured data (Product, Breadcrumb...).
 * Là Server Component — script render thẳng trong HTML để Google đọc được.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Dữ liệu do server tạo, không phải input người dùng -> an toàn.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
