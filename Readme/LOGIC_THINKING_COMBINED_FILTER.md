l# Kế hoạch & Tư duy Logic: Kết hợp bộ lọc Category và Collection (Combined Filtering)

Tài liệu này giải thích luồng tư duy logic (Logic Flow) để xây dựng tính năng lọc kết hợp (AND Condition) - Ví dụ: "Tìm sản phẩm thuộc danh mục **Phòng khách** VÀ nằm trong bộ sưu tập **Mùa hè**".

---

## 1. Tư duy cốt lõi (Core Mindset)

Để kết hợp 2 bộ lọc, chúng ta không được xử lý rời rạc. Hãy tưởng tượng bộ lọc giống như các lớp lưới sàng lọc:
1.  **Lớp 1 (Category):** Lấy tất cả đồ "Phòng khách".
2.  **Lớp 2 (Collection):** Từ đống đồ "Phòng khách" đó, chỉ giữ lại những món thuộc "Mùa hè".

**Quy tắc vàng:**
*   **URL là "nguồn chân lý" (Single Source of Truth):** Trạng thái lọc không nên lưu trong `useState` của React (vì F5 sẽ mất), mà phải lưu trên URL.
    *   *Sai:* `/product` (bên trong state có `{cat: 'A', col: 'B'}`)
    *   *Đúng:* `/product?category=phong-khach&collection=mua-he`

---

## 2. Luồng dữ liệu (Data Flow Architecture)

### Bước 1: Hành động người dùng (Client Side - `ProductFilter.tsx`)
Khi người dùng đang ở danh mục "Phòng khách" (`?category=phong-khach`) và chọn thêm "Mùa hè":
1.  **Đọc URL hiện tại:** Lấy các tham số đang có (đang có `category`).
2.  **Hợp nhất (Merge):** Thêm tham số `collection` vào danh sách.
3.  **Điều hướng:** Đẩy URL mới lên trình duyệt.

**Logic Code:**
```typescript
// Logic cũ (Sai): Lúc chọn Collection thì quên mất Category
router.push(`/product?collection=${newSlug}`); // -> Mất category cũ

// Logic mới (Đúng): Giữ lại cái cũ, thêm cái mới
const params = new URLSearchParams(searchParams); // Copy URL hiện tại
if (slug) params.set('collection', slug);         // Thêm/Update collection
else params.delete('collection');                 // Xóa collection nếu chọn "Tất cả"
router.push(`/product?${params.toString()}`);    // -> ?category=cu&collection=moi
```

### Bước 2: Tiếp nhận dữ liệu (Server Side - `page.tsx`)
Server component nhận URL mới và bóc tách dữ liệu.
*   Input: `searchParams = { category: 'phong-khach', collection: 'mua-he' }`
*   Logic: Chuẩn bị biến để gửi xuống Database (Sanity).
    *   `categorySlug`: 'phong-khach'
    *   `collectionSlug`: 'mua-he'

### Bước 3: Truy vấn Database (Sanity GROQ Query)
Đây là phần quan trọng nhất. Câu truy vấn phải linh hoạt: hiển thị đúng nếu có 1 điều kiện, 2 điều kiện, hoặc không có điều kiện nào.

**Logic "Null Check Pattern":**
Chúng ta không viết nhiều câu `if/else` trong code JS. Chúng ta để GROQ tự xử lý logic toán học.

Câu lệnh GROQ chuẩn:
```groq
*[_type == "product" 
  && ($cat == null || category->slug.current == $cat) 
  && ($col == null || collection->slug.current == $col)
]
```

**Giải thích logic chạy:**
1.  **Trường hợp 1 (Chỉ có Category):** `$cat='A'`, `$col=null`.
    *   Vế Category: `('A' == 'A')` -> **True**.
    *   Vế Collection: `(null == null)` -> **True** (Bỏ qua lọc collection, lấy tất cả).
    *   -> Kết quả: Lọc theo Category.
2.  **Trường hợp 2 (Cả hai):** `$cat='A'`, `$col='B'`.
    *   Vế Category: `category == 'A'` -> Phải đúng.
    *   Vế Collection: `collection == 'B'` -> Phải đúng.
    *   -> Kết quả: Sản phẩm phải thỏa mãn CẢ HAI (Giao của 2 tập hợp).

### Bước 4: Hiển thị giao diện (Suspense UI)
Khi URL thay đổi, Browser chưa tải xong dữ liệu mới. Chúng ta cần xóa danh sách cũ đi và hiện "Loading...".
*   **Kỹ thuật:** Thay đổi `key` của Suspense.
*   **Logic:** `key={categorySlug + collectionSlug}`.
*   Khi key đổi -> React hủy component cũ -> Hiện fallback -> Tải data xong -> Hiện component mới.

---

## 3. Tóm tắt kế hoạch thực hiện (Đã hoàn thành)

1.  **Sửa `ProductFilter.tsx`:** Chuyển hàm xử lý sự kiện sang dạng `updateParams` để không ghi đè tham số cũ. -> **Đã xong**.
2.  **Sửa `page.tsx`:** Đọc được cả 2 tham số `category` và `collection` từ `searchParams` cùng lúc. -> **Đã xong**.
3.  **Sửa `queries.ts`:** Cập nhật query GROQ để chấp nhận 2 biến `$categorySlug` và `$collectionSlug` với logic `OR NULL` như trên. -> **Đã xong**.

## 4. Mở rộng (Next Steps)
Nếu tích hợp thêm bộ lọc giá (Price Range) sau này, bạn vẫn áp dụng đúng logic này:
1.  **Client:** `params.set('minPrice', 100)` (Giữ nguyên cat & col).
2.  **Page:** Đọc thêm `minPrice`.
3.  **Query:** Thêm `&& (price >= $minPrice)`.
