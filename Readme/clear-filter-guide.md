# Hướng Dẫn Thêm Nút "X" Cho Bộ Lọc (Clear Filter Button)

Tài liệu này giải thích logic và cách thêm nút 'X' để người dùng có thể xóa nhanh bộ lọc *Category* hoặc *Collection* đang chọn.

---

## 1. Khái Niệm (Concept)

Hiện tại, người dùng phải mở dropdown và chọn "Tất cả" mới xóa được bộ lọc. Trải nghiệm tốt hơn là:
Khi một bộ lọc (ví dụ: *Category: Bát đĩa*) đang được chọn -> Hiển thị ngay một nút "X" nhỏ bên cạnh tên bộ lọc đó.
Bấm vào "X" -> Xóa ngay bộ lọc đó mà không cần mở dropdown.

## 2. Logic Hoạt Động

1.  **Kiểm tra Trạng thái:** Component `ProductFilter` cần biết liệu có bộ lọc nào đang active không (biến `currentCategorySlug` và `currentCollectionSlug`).
2.  **Render Điều kiện:**
    *   Nếu **KHÔNG** có bộ lọc: Hiển thị icon mũi tên xuống (ChevronDown) như bình thường để mở dropdown.
    *   Nếu **CÓ** bộ lọc: Hiển thị icon "X" (XIcon).
3.  **Xử lý Sự kiện (Event Handling):**
    *   Khi click vào "X": Gọi hàm `updateParams('category', null)` (hoặc 'collection') để xóa query param trên URL.
    *   **Lưu ý quan trọng:** Cần chặn sự kiện click lan truyền (`e.stopPropagation()`) để khi bấm "X", dropdown không bị bật mở/đóng ngoài ý muốn.

## 3. Hướng Dẫn Triển Khai (Step-by-Step)

### Bước 1: Import Icon "X"
Trong file `components/product/ProductFilter.tsx`, import thêm icon `X` từ `lucide-react`.

```tsx
import { ChevronDown, Search, X } from "lucide-react" // Thêm X vào đây
```

### Bước 2: Cập Nhật Nút Bấm Category
Tìm đoạn code render nút `Category`. Thay thế logic hiển thị icon bên phải.

**Logic cũ:**
```tsx
<ChevronDown className={`w-4 h-4 ...`} />
```

**Logic mới:**
```tsx
{currentCategorySlug ? (
    <div
        onClick={(e) => {
            e.stopPropagation(); // Ngăn chặn mở dropdown
            updateParams('category', null); // Xóa filter
        }}
        className="p-1 hover:bg-gray-200 rounded-full transition-colors"
    >
        <X className="w-3 h-3 text-secondary" />
    </div>
) : (
    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openDropdown === 'category' ? 'rotate-180' : ''}`} />
)}
```

### Bước 3: Cập Nhật Nút Bấm Collection
Làm tương tự cho phần `Collection`.

```tsx
{currentCollectionSlug ? (
    <div
        onClick={(e) => {
            e.stopPropagation();
            updateParams('collection', null);
        }}
        className="p-1 hover:bg-gray-200 rounded-full transition-colors"
    >
        <X className="w-3 h-3 text-secondary" />
    </div>
) : (
    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openDropdown === 'collection' ? 'rotate-180' : ''}`} />
)}
```

---

### Tác dụng
- Người dùng nhận biết rõ ràng bộ lọc nào đang bật.
- Thao tác tắt bộ lọc nhanh hơn 1 bước (không cần mở menu).
