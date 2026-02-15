# Kế hoạch Nâng cấp Trang Sản phẩm

Tài liệu này mô tả chi tiết 3 tính năng mới để nâng cấp trải nghiệm người dùng và SEO cho trang sản phẩm Kim Kỳ Ceramics.

---

## 1. Quick View (Xem Nhanh)

### Logic hoạt động
Thay vì buộc người dùng phải truy cập vào trang chi tiết để xem thông tin cơ bản, tính năng Quick View cho phép xem tóm tắt sản phẩm ngay tại danh sách.
1.  **Trigger:** Người dùng bấm vào nút (thường là icon con mắt) trên `ProductCard`.
2.  **State:** `ProductList` (hoặc một Global State) sẽ giữ trạng thái `selectedProduct` và `isOpen`.
3.  **Display:** Một Modal (Popup) hiện lên giữa màn hình, đè lên nội dung hiện tại (overlay).
4.  **Content:** Hiển thị ảnh lớn, tên, giá (hoặc nút liên hệ), mô tả ngắn và link đến trang chi tiết đầy đủ.

### Hướng dẫn triển khai
1.  **Tạo Component Modal:**
    *   File: `components/product/QuickViewModal.tsx`
    *   Sử dụng `fixed position` để căn giữa màn hình.
    *   Nhận props: `product`, `isOpen`, `onClose`.
2.  **Cập nhật ProductList:**
    *   Thêm state `currentProduct` và `isModalOpen`.
    *   Truyền hàm `openQuickView(product)` xuống `ProductCard`.
3.  **Cập nhật ProductCard:**
    *   Thêm nút "Xem nhanh" (icon Eye) vào góc ảnh hoặc hiển thị khi hover.
    *   Khi bấm nút -> gọi hàm từ props để mở Modal.

---

## 2. Schema Markup (JSON-LD) cho SEO

### Logic hoạt động
Google và các công cụ tìm kiếm cần hiểu rõ cấu trúc dữ liệu của sản phẩm để hiển thị **Rich Snippets** (ảnh, giá, đánh giá sao, tình trạng kho hang) ngay trên trang kết quả tìm kiếm.
JSON-LD (JavaScript Object Notation for Linked Data) là định dạng Google khuyến nghị.
1.  **Data mapping:** Lấy dữ liệu từ Sanity (tên, ảnh, mô tả, danh mục).
2.  **Injection:** Chèn đoạn script JSON vào thẻ `<head>` hoặc `<body>` của trang chi tiết sản phẩm.

### Hướng dẫn triển khai
1.  **File mục tiêu:** `app/(site)/product/[category]/[slug]/page.tsx`
2.  **Cấu trúc JSON-LD chuẩn:**
    ```tsx
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      image: product.image,
      description: product.description,
      brand: {
        '@type': 'Brand',
        name: 'Kim Kỳ Ceramics'
      },
      offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        priceCurrency: 'VND',
        price: '0' // Hoặc để trống nếu là hàng liên hệ
      }
    }
    ```
3.  **Render:** Thêm thẻ `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />` vào JSX.

---

## 3. Bộ lọc Mobile Nâng cao (Advanced Mobile Filter)

### Logic hoạt động
Trên mobile, không gian hiển thị hẹp. Dropdown truyền thống (như hiện tại) có thể khó thao tác hoặc chiếm diện tích khi mở ra.
Giải pháp là sử dụng **Off-canvas Drawer** (Menu trượt từ cạnh màn hình).
1.  **Trigger:** Một nút "Bộ lọc" cố định hoặc nằm trên thanh công cụ.
2.  **UI:** Khi bấm, một panel trượt từ phải (hoặc dưới) lên, chiếm toàn bộ hoặc một phần màn hình.
3.  **Experience:** Bên trong Drawer chứa các nhóm lọc (Accordion) cho Danh mục, Bộ sưu tập. Nút "Áp dụng" sẽ đóng Drawer và thực hiện query.

### Hướng dẫn triển khai
1.  **Cập nhật ProductFilter:**
    *   File: `components/product/ProductFilter.tsx`
    *   Thêm state `isMobileFilterOpen`.
2.  **Xây dựng UI Drawer:**
    *   Tạo lớp phủ `fixed inset-0 z-50 bg-black/50` (overlay).
    *   Tạo panel `fixed right-0 top-0 h-full w-[80%] bg-white` với hiệu ứng transition (slide-in).
3.  **Responsive Logic:**
    *   Ẩn bộ lọc dropdown cũ trên mobile (`hidden md:flex`).
    *   Hiện nút kích hoạt Drawer trên mobile (`flex md:hidden`).
    *   Bên trong Drawer, tái sử dụng logic lọc (update params) như phiên bản desktop nhưng trình bày dạng danh sách dọc.
