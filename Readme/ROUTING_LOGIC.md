# Giải Thích Logic Routing & SEO Optimization

Tài liệu này giải thích chi tiết về cấu trúc URL, logic routing và lý do tại sao phương pháp này được chọn để tối ưu hóa SEO và trải nghiệm người dùng (UX) cho dự án Kim Kỳ Ceramic.

## 1. Cấu trúc URL (Routing Structure)

Chúng ta đã chuyển đổi từ cấu trúc sử dụng Query Parameters sang Dynamic Routes phân cấp:

-   **Cũ:**
    -   Danh sách (Filter): `/product?category=phong-khach`
    -   Chi tiết: `/products/binh-hoa-01`
-   **Mới (Hiện tại):**
    -   Danh sách (Category): **`/product/phong-khach`**
    -   Chi tiết (Detail): **`/product/phong-khach/binh-hoa-01`**

## 2. Tại sao chọn cách này? (Ưu điểm)

### A. Tối ưu hóa SEO (Search Engine Optimization)
*   **Từ khóa trong URL:** Google và các công cụ tìm kiếm ưu tiên URL chứa từ khóa mục tiêu. `/product/phong-khach` rõ ràng hơn rất nhiều so với `/product?category=phong-khach` (đối với Google, tham số sau dấu `?` thường dùng để lọc dữ liệu hơn là một trang đích).
*   **Cấu trúc phân cấp (Silo Structure):** URL `/product/category/product-name` giúp bot tìm kiếm hiểu rõ mối quan hệ cha-con giữa sản phẩm và danh mục. Điều này giúp tăng "Link Juice" (sức mạnh liên kết) cho cả trang danh mục và trang sản phẩm.
*   **Breadcrumbs:** Cấu trúc này dễ dàng tạo ra Breadcrumbs (Product > Phòng Khách > Bình Hoa) tự động.

### B. Trải nghiệm người dùng (UX)
*   **URL dễ đọc, dễ nhớ:** Người dùng nhìn vào URL là biết đang ở đâu.
*   **Clean URL:** Trông chuyên nghiệp và đáng tin cậy hơn.

## 3. Cách hoạt động & Giải thích chi tiết Code

Hệ thống hoạt động dựa trên File-system Routing của Next.js (App Router).

### Cấu trúc Thư mục:
```
app/
└── (site)/
    └── product/
        ├── page.tsx                // Trang gốc: /product (Tất cả sản phẩm)
        └── [category]/             // Dynamic Route cho Danh mục
            ├── page.tsx            // Trang: /product/phong-khach
            └── [slug]/             // Dynamic Route cho Chi tiết sản phẩm
                └── page.tsx        // Trang: /product/phong-khach/binh-hoa-01
```

### Chi tiết từng file:

#### 1. `app/(site)/product/[category]/page.tsx`
Đây là trang hiển thị danh sách sản phẩm khi người dùng vào `/product/phong-khach`.

```tsx
interface CategoryPageProps {
    params: Promise<{ category: string }> // Nhận tham số 'category' từ URL
}

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { category } = await params; // Lấy giá trị 'phong-khach'
    
    // ... Fetch dữ liệu ...

    return (
        // Render ProductList với filter category tương ứng
        // Truyền activeCategorySlug để ProductFilter biết đang ở danh mục nào
        <ProductFilter activeCategorySlug={category} ... />
        <Suspense ...>
            <ProductList categorySlug={category} />
        </Suspense>
    );
}
```

#### 2. `components/product/ProductFilter.tsx`
Component này điều khiển việc chuyển hướng.

```tsx
// Logic xử lý khi chọn danh mục
const handleSelectCategory = (slug: string) => {
    if (slug) {
        // Thay vì push '?category=slug', giờ push thẳng vào path '/product/slug'
        router.push(`/product/${slug}`, { scroll: false });
    } else {
        // Về trang gốc (Tất cả)
        router.push("/product", { scroll: false });
    }
    // ...
};
```

#### 3. `components/product/ProductCard.tsx`
Link từ thẻ sản phẩm đến trang chi tiết.

```tsx
// Cần cả categorySlug và productSlug để tạo URL đúng chuẩn
<Link href={`/product/${product.categorySlug}/${product.slug}`} ... >
```

### 4. Vấn đề "Scroll Reset"
Trong `CategoryPage` và `ProductFilter`, chúng ta sử dụng `{ scroll: false }` hoặc cấu trúc Layout chung để khi chuyển giữa các danh mục, trang không bị nhảy (flicker) một cách khó chịu, tạo cảm giác mượt mà như một ứng dụng (SPA).

---
**Tóm lại:** Cách tiếp cận này tận dụng sức mạnh Routing của Next.js để tạo ra một cấu trúc URL thân thiện nhất với Google và người dùng, đồng thời giữ cho code logic phân tách rõ ràng (mỗi cấp độ URL có một `page.tsx` riêng để xử lý).
