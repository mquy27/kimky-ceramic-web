# Tổng kết & Tư duy Logic: Hệ thống Lọc Sản Phẩm (Filtering System)

Tài liệu này tổng hợp toàn bộ quá trình xây dựng tính năng lọc sản phẩm (Category + Collection + Search), giải thích "Tại sao làm như vậy?" và các khái niệm cốt lõi trong Next.js/React đã được áp dụng.

---

## 1. Tổng quan các thay đổi (What Changed?)

Chúng ta đã nâng cấp trang sản phẩm từ việc chỉ hiển thị danh sách đơn giản thành một hệ thống lọc đa tầng:

1.  **Frontend (`ProductFilter.tsx`):**
    *   Thêm Dropdown cho Collection.
    *   Thêm Input Search với Debounce.
    *   Logic `updateParams`: Hợp nhất (Merge) các bộ lọc thay vì ghi đè.
2.  **Server (`page.tsx`):**
    *   Đọc tham số URL (`searchParams`).
    *   Truyền dữ liệu xuống Query và Component con.
    *   Sử dụng `Suspense` key để trigger reload.
3.  **Backend (`queries.ts` & `action.tsx`):**
    *   Cập nhật GROQ Query để lọc kết hợp 3 điều kiện (Category AND Collection AND Search).

---

## 2. Các Khái niệm & Tư duy Logic (Why & How?)

### A. Single Source of Truth (Nguồn chân lý duy nhất)
*   **Concept:** Trạng thái của ứng dụng (đang lọc cái gì) không nằm trong bộ nhớ tạm (React State) mà nằm trên **URL**.
*   **Tại sao dùng?**
    *   Để người dùng có thể **Share Link** cho người khác (gửi link `?category=binh` là người kia thấy đúng danh sách bình).
    *   Để khi **F5 (Reload)** trang web, bộ lọc không bị mất.
*   **Thực hiện:** Thay vì `setState`, ta dùng `router.push('?param=value')`.

### B. Debounce (Kỹ thuật Trì hoãn)
*   **Concept:** Không xử lý ngay lập tức mỗi khi có sự kiện, mà đợi một khoảng thời gian ngắn xem có sự kiện mới không. Nếu có thì hủy cái cũ, chờ tiếp.
*   **Tại sao dùng?** Khi gõ ô tìm kiếm, người dùng gõ rất nhanh (vài chục ký tự). Nếu cập nhật URL (và gọi API) sau mỗi ký tự -> Server sẽ quá tải, UI bị giật.
*   **Thực hiện:** Dùng `setTimeout` 500ms trong `useEffect`.

### C. Server Components & Suspense (Kiến trúc Next.js App Router)
*   **Concept:** `page.tsx` là Server Component, code chạy trên server để lấy dữ liệu rồi mới gửi HTML về. `Suspense` là ranh giới để React biết "chỗ này đang chờ dữ liệu".
*   **Tại sao dùng?**
    *   Tối ưu SEO (Google đọc được dữ liệu ngay).
    *   Không lộ logic Database xuống Client.
*   **Logic `key`:** Khi đổi `key` của Suspense (`key={cat + col + search}`), React hiểu là "Component này đã khác hoàn toàn rồi", nên nó hủy cái cũ đi và tạo lại cái mới -> Kích hoạt hiệu ứng Loading và Fetch lại dữ liệu mới nhất.

### D. Controlled Input (Kiểm soát Form)
*   **Concept:** Giá trị của ô input được gắn chặt với React State (`value={state}`).
*   **Tại sao dùng?** Để đồng bộ hóa dữ liệu giữa URL và ô Input. Khi F5, URL có `?search=abc`, React đọc URL rồi set vào State, Input tự hiện chữ "abc".

### E. GROQ "Null Check" Pattern (Truy vấn mềm dẻo)
*   **Concept:** `($param == null || field == $param)`
*   **Tại sao dùng?** Đây là cách viết query thông minh để xử lý Dynamic Filter.
    *   Nếu người dùng KHÔNG lọc (param = null) -> Vế đầu `true` -> Lấy hết.
    *   Nếu người dùng CÓ lọc -> Vế đầu `false` -> Chạy vế sau (so sánh field).
    *   Giúp ta chỉ cần viết 1 câu query duy nhất cho mọi trường hợp (lọc 1 cái, 2 cái hay 3 cái đều chạy tốt).

### F. URLSearchParams (Biến `params`)
*   **Concept:** Một API chuẩn của trình duyệt để xử lý Query String.
*   **Tại sao dùng?** Thay vì nối chuỗi thủ công (`url + "&a=b"`) rất dễ lỗi cú pháp, ta dùng `params.set('key', 'value')` hoặc `params.delete('key')`. Nó giúp thao tác URL an toàn và chính xác tuyệt đối.
*   **Lưu ý:** Khác với `params` trong [page.tsx](cci:7://file:///d:/Workspace/kimky-ceramic-web/app/%28site%29/product/page.tsx:0:0-0:0) (Route Params - tham số đường dẫn), `params` ở Filter là Query Params (tham số truy vấn).
---

## 3. Tóm lại
Bạn đã xây dựng một hệ thống theo chuẩn **Modern Web App**:
1.  **URL-Driven Development:** URL điều khiển UI.
2.  **Performance First:** Debounce, Suspense Loading.
3.  **Clean Architecture:** Tách biệt rõ ràng Data Fetching (Server) và Interactive UI (Client).
