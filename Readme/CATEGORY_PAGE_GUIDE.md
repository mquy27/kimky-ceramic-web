# Hướng Dẫn Tùy Biến Trang Danh Mục (Category Page Breakdown)

Tài liệu này hướng dẫn cách tách biệt logic giữa trang **Tất cả sản phẩm** và trang **Chi tiết danh mục**.

## Mục tiêu
1.  **Trang chính (`/product`):** Giữ nguyên như cũ (có Filter, có CategoryList, có CollectionList).
2.  **Trang danh mục (`/product/[category]`):** 
    -   **ẨN:** CategoryList, CollectionList, ProductFilter (Dropdown).
    -   **HIỆN:** Breadcrumb, Tiêu đề danh mục, Danh sách sản phẩm.

## Các bước thực hiện (Step-by-Step)

### Bước 1: Tạo Component Breadcrumb (Nếu chưa có)
Tạo file `components/shared/Breadcrumb.tsx` để hiển thị đường dẫn: `Trang chủ > Sản phẩm > Phòng khách`.

```tsx
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbProps {
    items: { label: string; href: string }[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
    return (
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-secondary">Trang chủ</Link>
            {items.map((item, index) => (
                <div key={item.href} className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4" />
                    <Link 
                        href={item.href} 
                        className={index === items.length - 1 ? "font-semibold text-secondary" : "hover:text-secondary"}
                    >
                        {item.label}
                    </Link>
                </div>
            ))}
        </nav>
    );
}
```

### Bước 2: Chỉnh sửa trang Danh Mục (`app/(site)/product/[category]/page.tsx`)

Chúng ta sẽ dọn dẹp file này, xóa bỏ các thành phần không cần thiết và thêm Breadcrumb.

**Code mẫu:**

```tsx
import { client } from "@/sanity/lib/client";
import { PRODUCT_LIST_QUERY } from "@/sanity/lib/queries"; // (Hoặc query lấy title category nếu cần)
import Breadcrumb from "@/components/shared/Breadcrumb";
import ProductList from "@/components/product/ProductList";
import { Suspense } from "react";
import { notFound } from "next/navigation";

// Query nhỏ để lấy tên Category (Title) dựa trên slug
const CATEGORY_TITLE_QUERY = `*[_type == "category" && slug.current == $slug][0].title`;

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    
    // 1. Lấy tên danh mục để hiển thị (ví dụ: "Phòng khách")
    const categoryTitle = await client.fetch(CATEGORY_TITLE_QUERY, { slug: category });

    if (!categoryTitle) return notFound(); // 404 nếu slug sai

    return (
        <div className="container mx-auto px-2.5 md:px-5 lg:px-30 py-8">
            {/* 2. Breadcrumb */}
            <Breadcrumb items={[
                { label: "Sản phẩm", href: "/product" },
                { label: categoryTitle, href: `/product/${category}` }
            ]} />

            {/* 3. Tiêu đề trang */}
            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 border-l-4 border-secondary pl-4">
                {categoryTitle}
            </h1>

            {/* 4. Chỉ hiển thị Product List, không có Filter phức tạp */}
            <Suspense fallback={<div>Đang tải...</div>}>
                <ProductList categorySlug={category} />
            </Suspense>
        </div>
    );
}
```

### Bước 3: Kiểm tra Link ở CategoryList
Trong `components/home/CategoryList.tsx`, đảm bảo Link trỏ đúng về trang mới này:
```tsx
<Link href={`/product/${category.slug}`} ... >
```
*(Hiện tại bạn đã làm đúng bước này rồi)*

## Kết quả đạt được
-   Khi vào `/product`: Người dùng thấy giao diện đầy đủ chức năng tìm kiếm/lọc.
-   Khi chọn "Phòng khách": Người dùng được dẫn đến "trang chuyên biệt" của phòng khách, sạch sẽ, tập trung vào sản phẩm, có đường dẫn để quay lại.

---
**Lưu ý:** Nếu bạn muốn áp dụng luôn, tôi có thể thực hiện sửa đổi file `app/(site)/product/[category]/page.tsx` theo hướng dẫn trên ngay lập tức.
