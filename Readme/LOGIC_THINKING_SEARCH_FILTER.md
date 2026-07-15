# Kế hoạch & Tư duy Logic: Thêm chức năng tìm kiếm (Search) vào bộ lọc

Tài liệu này hướng dẫn luồng tư duy để tích hợp thêm một thanh tìm kiếm (Input Search) vào hệ thống filter hiện tại, sao cho nó hoạt động hòa hợp với Category và Collection.

---

## 1. Tư duy cốt lõi (Core Mindset)

Bộ lọc bây giờ sẽ có 3 lớp điều kiện kết hợp (AND Condition):
**Category** + **Collection** + **Search Keyword**

Ví dụ: Tìm sản phẩm "bình hoa" (`keyword`) thuộc danh mục "Phòng khách" (`category`) trong bộ sưu tập "Mùa hè" (`collection`).

**Quy tắc:**
1.  **Search cũng nằm trên URL:** Giống như 2 bộ lọc kia, từ khóa tìm kiếm phải được lưu vào URL parameter (ví dụ: `?search=binh+hoa`).
2.  **Debounce Input:** Vì người dùng gõ từng ký tự, ta không nên reload URL ngay lập tức. Cần đợi người dùng dừng gõ khoảng 300ms-500ms mới cập nhật URL để tránh giật lag.

---

## 2. Các bước thực hiện (Implementation Steps)

### Bước 1: UI & Client Logic (`ProductFilter.tsx`)
1.  **Thêm Input:** Thêm một ô `input` vào giao diện `ProductFilter`.
2.  **Local State for Input:** Tạo state `searchTerm` lưu giá trị ô input để hiển thị ngay khi gõ.
3.  **Sync URL to Input:** Khi component mount, lấy giá trị `searchParams.get('search')` để điền vào ô input (giữ trạng thái khi F5).
4.  **Debounce Logic:**
    *   Dùng `useEffect` lắng nghe `searchTerm`.
    *   Set timer (`setTimeout`) để gọi hàm `updateParams('search', value)` sau 500ms.
    *   Clear timer (`clearTimeout`) nếu người dùng gõ tiếp.

**Logic Code (Preview):**
```typescript
const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');

useEffect(() => {
    const timeoutId = setTimeout(() => {
        // Chỉ update URL nếu giá trị thực sự thay đổi so với URL hiện tại
        if (searchTerm !== searchParams.get('search')) {
            updateParams('search', searchTerm || null);
        }
    }, 500);
    return () => clearTimeout(timeoutId);
}, [searchTerm]);
```

### Bước 2: Server Data Handling (`page.tsx`)
1.  **Nhận tham số:** Đọc thêm `search` từ `searchParams`.
    ```typescript
    const rawSearch = resolvedSearchParams.search;
    const searchSlug = (typeof rawSearch === 'string' && rawSearch !== '') ? rawSearch : null;
    ```
2.  **Truyền xuống Query:** Đưa biến `searchSlug` này vào hàm `fetch` và `PRODUCT_LIST_QUERY`.
3.  **Update Suspense:** Cập nhật `key` của Suspense để bao gồm cả `searchSlug` -> UI reload khi search.

### Bước 3: Database Query (`queries.ts`)
Cập nhật câu lệnh GROQ để lọc theo tên sản phẩm.
*   Sanity dùng toán tử `match` để tìm kiếm text.
*   Cú pháp: `name match $search + "*"` (Dấu `*` để tìm kiếm gần đúng, ví dụ gõ "ho" tìm ra "hoa").

**New GROQ Logic:**
```groq
*[_type == "product" 
  && ($cat == null || category->slug.current == $cat) 
  && ($col == null || collection->slug.current == $col)
  && ($search == null || name match $search + "*")
]
```

### Bước 4: Pagination & Load More (`action.tsx`)
*   Cần update hàm `fetchMoreProducts` trong `action.tsx` để nhận thêm tham số `searchSlug`, đảm bảo khi bấm "Xem thêm" nó vẫn nhớ từ khóa đang tìm.

---

## 3. Tổng kết

Bạn sẽ làm theo trình tự:
1.  **Frontend (`ProductFilter`)**: Thêm ô input + Debounce logic.
2.  **Page (`page.tsx`)**: Đón nhận param `search`.
3.  **Backend (`queries.ts`, `action.tsx`)**: Sửa câu query để lọc theo tên.
