# Kế hoạch Update Filter Dropdown cho Collection

Tài liệu này hướng dẫn chi tiết cách tư duy và các bước thực hiện để thêm chức năng lọc theo "Bộ sưu tập" (Collection) vào trang sản phẩm.

## 1. Tư duy Logic (Logical Thinking)

Khi muốn thêm một bộ lọc mới, chúng ta cần trả lời 3 câu hỏi cốt lõi:

1.  **Dữ liệu ở đâu?** (Data Source)
    *   Hiện tại trang Product chỉ lấy `categories`. Chúng ta cần lấy thêm danh sách `collections` từ Sanity.
    *   *Hành động*: Cần sửa câu truy vấn (Query).

2.  **Dữ liệu truyền đi như thế nào?** (Data Flow)
    *   Sanity -> `page.tsx` (Server Component) -> `ProductFilter.tsx` (Client Component).
    *   *Hành động*: Cần cập nhật props cho component.

3.  **Thay đổi URL như thế nào?** (State Management)
    *   Filter trên web thương mại điện tử thường dùng URL Search Params để có thể share link (ví dụ: `?collection=mua-ha`).
    *   Khi chọn dropdown, ta sẽ `router.push` URL mới.
    *   Logic của `Category` và `Collection` có thể chạy song song (vừa lọc danh mục, vừa lọc bộ sưu tập).

---

## 2. Kế hoạch Thực hiện (Implementation Plan)

### Bước 1: Chuẩn bị dữ liệu (Backend/Inteface)
Chúng ta cần lấy danh sách Collection từ Sanity để hiển thị vào Dropdown.

*   **File**: `sanity/lib/queries.ts`
*   **Task**: Cập nhật `PRODUCT_PAGE_DATA_QUERY` để lấy thêm field `collections`.
    ```typescript
    // Thêm đoạn này vào query
    "collections": *[_type == "collection"] | order(title asc) {
        title,
        "slug": slug.current
    }
    ```

### Bước 2: Cập nhật Parent Component (Server Side)
Nơi gọi dữ liệu và truyền xuống dưới.

*   **File**: `app/(site)/product/page.tsx` (hoặc nơi gọi `ProductFilter`)
*   **Task**:
    1.  Đọc dữ liệu `collections` từ kết quả fetch.
    2.  Truyền `collections` vào component `<ProductFilter />`.

### Bước 3: Cập nhật UI Component (Client Side)
Đây là nơi xử lý logic hiển thị và tương tác.

*   **File**: `components/product/ProductFilter.tsx`
*   **Task**:
    1.  **Update Interface**: Thêm `collections: { title: string, slug: string }[]` vào `ProductFilterProps`.
    2.  **Thêm State/Logic**:
        *   Lấy `collection` từ URL (giống `category`).
        *   Tạo state `isCollectionOpen` cho dropdown thứ 2.
    3.  **Render Dropdown**:
        *   Copy logic của Category Dropdown.
        *   Sửa lại `onClick` để push URL có param `collection=...`.
        *   *Lưu ý*: Khi push URL, cần giữ lại param `category` nếu đang có (hoặc reset tùy business logic của bạn, thường là giữ lại để filter kết hợp).

### Bước 4: Kiểm tra Logic lọc (Action)
Đảm bảo khi URL thay đổi, danh sách sản phẩm thay đổi theo.

*   **File**: `app/action.tsx` & `sanity/lib/queries.ts`
*   **Check**:
    *   `PRODUCT_LIST_QUERY` hiện tại đã có logic `($collectionSlug == null || collection->slug.current == $collectionSlug)`. (Đã có sẵn, không cần sửa).
    *   Hàm `fetchMoreProducts` trong `action.tsx` đã nhận tham số `collectionSlug`. (Đã có sẵn).

---

## 3. Checklist
- [ ] Query lấy được `collections`.
- [ ] `ProductFilter` nhận được list `collections`.
- [ ] Dropdown Collection hiển thị đúng danh sách.
- [ ] Chọn Collection -> URL thay đổi (`?collection=abc`).
- [ ] Danh sách sản phẩm cập nhật đúng theo Collection mới chọn.
- [ ] Nút "Load More" vẫn hoạt động đúng với filter mới.
