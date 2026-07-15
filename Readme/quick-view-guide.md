# Hướng Dẫn Logic & Khái Niệm: Quick View Modal (Xem Nhanh)

Tài liệu này giải thích tư duy lập trình (mindset), luồng dữ liệu (data flow) và cách xây dựng tính năng "Xem Nhanh" sản phẩm mà không cần chuyển trang.

---

## 1. Khái Niệm (Concept)

**Quick View** là một cửa sổ bật lên (Modal/Popup) hiển thị thông tin tóm tắt của sản phẩm ngay trên trang danh sách.
*   **Mục đích:** Giúp người dùng xem nhanh chi tiết (giá, kích thước, ảnh) mà không làm gián đoạn trải nghiệm lướt danh sách.
*   **UX Pattern:** Thường được kích hoạt bằng một nút (icon con mắt) xuất hiện khi rê chuột (hover) vào thẻ sản phẩm.

---

## 2. Kiến Trúc & Luồng Dữ Liệu (Architecture & Data Flow)

Để làm tính năng này, chúng ta cần phối hợp giữa 3 thành phần chính:

### A. Các Thành Phần (Components)

1.  **`ProductCard` (Trigger):** Nơi chứa nút bấm "Xem nhanh". Component này *không* chứa Modal, nó chỉ "báo" cho cha biết là "Tôi vừa được bấm".
2.  **`ProductList` (Orchestrator - Nhạc trưởng):** Nơi quản lý danh sách sản phẩm. Đây là nơi lý tưởng để giữ trạng thái (State) của Modal vì nó bao trùm tất cả các Card.
3.  **`QuickViewModal` (Presentation):** Component giao diện của Modal. Nó chỉ hiển thị dữ liệu được truyền vào và có nút đóng.

### B. Quản Lý Trạng Thái (State Management)

Chúng ta cần 2 biến state chính nằm tại `ProductList`:
1.  `selectedProduct`: Lưu trữ object sản phẩm đang được chọn xem (nếu null nghĩa là chưa chọn gì).
2.  `isModalOpen`: (Optional) Biến boolean để bật tắt modal (thường chỉ cần check `if (selectedProduct)` là đủ).

### C. Luồng Hoạt Động (Workflow)

1.  **Người dùng** click nút "Xem nhanh" trên `ProductCard` A.
2.  `ProductCard` gọi hàm `onQuickView(productA)` (hàm này được `ProductList` truyền xuống).
3.  `ProductList` cập nhật state: `setSelectedProduct(productA)`.
4.  React nhận thấy state thay đổi -> Render lại `ProductList`.
5.  `QuickViewModal` xuất hiện (do có dữ liệu `selectedProduct`) và hiển thị thông tin của Product A.
6.  **Người dùng** bấm nút "X" hoặc click ra ngoài.
7.  `QuickViewModal` gọi hàm `onClose`.
8.  `ProductList` set `setSelectedProduct(null)` -> Modal biến mất.

---

## 3. Hướng Dẫn Kỹ Thuật & Code Mẫu (Implementation Guide)

### Phần 1: Tạo Component `QuickViewModal` UI

Tạo file mới tại: `components/product/QuickViewModal.tsx`

```tsx
"use client"
import Image from "next/image"
import Link from "next/link"
import { X, ArrowRight } from "lucide-react"
import { useEffect } from "react"
import { PortableText } from "@portabletext/react"

interface QuickViewModalProps {
    product: any; // Thay any bằng interface Product của bạn
    onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
    if (!product) return null;

    // Ngăn cuộn trang body khi mở modal
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        }
    }, []);

    return (
        // Overlay nền đen mờ
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
            
            {/* Modal Content */}
            <div 
                className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col md:flex-row" 
                onClick={(e) => e.stopPropagation()} // Chặn click xuyên qua modal để không đóng
            >
                {/* Nút đóng */}
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-gray-100 transition-colors"
                >
                    <X className="w-5 h-5 text-gray-500" />
                </button>

                {/* Cột Trái: Ảnh */}
                <div className="w-full md:w-1/2 aspect-square md:aspect-auto relative bg-gray-100">
                    {product.imageUrl && (
                        <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            className="object-cover"
                        />
                    )}
                </div>

                {/* Cột Phải: Thông tin */}
                <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col">
                    <div className="mb-4">
                        <span className="text-secondary text-sm font-medium uppercase tracking-wider">
                            {product.category}
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 font-primary">
                            {product.name}
                        </h2>
                    </div>

                    {/* Mô tả ngắn (nếu có) hoặc cắt bớt từ mô tả dài */}
                    <div className="prose prose-sm text-gray-600 mb-6 flex-grow line-clamp-6">
                         {/* Render PortableText hoặc text thường tùy dữ liệu */}
                        {product.description_product ? (
                            <PortableText value={product.description_product} /> 
                        ) : (
                            <p>Đang cập nhật mô tả...</p> 
                        )}
                    </div>

                    {/* Footer Modal: Nút Xem Chi Tiết */}
                    <div className="mt-auto border-t pt-6 flex justify-end">
                        <Link 
                            href={`/product/${product.categorySlug}/${product.slug}`}
                            className="inline-flex items-center gap-2 bg-button text-white px-6 py-3 rounded-full font-medium hover:bg-button/90 transition-transform active:scale-95"
                        >
                            Xem chi tiết đầy đủ
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
```

### Phần 2: Cập Nhật `ProductCard` (Trigger)

Sửa file: `components/product/ProductCard.tsx`
Thêm prop `onQuickView` và nút kích hoạt (ví dụ icon con mắt).

```tsx
// Nhớ import Eye icon
import { Eye } from "lucide-react";

interface ProductCardProps {
    product: any;
    onQuickView?: (product: any) => void; // Thêm prop này (optional để tránh lỗi ở chỗ khác chưa dùng)
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  // ... code cũ

  return (
    <div className="group relative ...">
        {/* Code hiển thị ảnh cũ ... */}
        {/* Thêm nút Quick View overlay lên ảnh */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10 pointer-events-none" />
        
        {/* Button container - center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 flex gap-2 translate-y-4 group-hover:translate-y-0">
            {onQuickView && (
                <button
                    onClick={(e) => {
                        e.preventDefault(); // Chặn link to page
                        e.stopPropagation(); // Chặn sự kiện nổi bọt
                        onQuickView(product);
                    }}
                    className="p-3 bg-white text-gray-800 rounded-full shadow-lg hover:bg-secondary hover:text-white transition-all transform hover:scale-110"
                    title="Xem nhanh"
                >
                    <Eye className="w-5 h-5" />
                </button>
            )}
        </div>

        {/* Link bao ngoài card cũ ... */}
        <Link href={`/product/...`}>
           {/* ... nội dung card ... */}
        </Link>
    </div>
  )
}
```

### Phần 3: Kết Nối Tại `ProductList` (Orchestrator)

Sửa file: `components/product/ProductList.tsx`
Kết nối logic state và truyền hàm xuống card. (Bạn đã làm đúng phần state, chỉ cần truyền prop).

```tsx
"use client"
import { useState } from "react";
import QuickViewModal from "./QuickViewModal"; // Import modal vừa tạo

export default function ProductList({ ... }) {
    // 1. State
    const [selectedProduct, setSelectedProduct] = useState<any>(null);

    return (
        <div>
           {/* Grid sản phẩm */}
           <div>
               {products.map((product) => (
                   <ProductCard 
                       key={product._id} 
                       product={product}
                       // 2. Truyền hàm callback
                       onQuickView={(p) => setSelectedProduct(p)} 
                   />
               ))}
           </div>

           {/* 3. Render Modal */}
           {selectedProduct && (
               <QuickViewModal 
                   product={selectedProduct} 
                   onClose={() => setSelectedProduct(null)} 
               />
           )}
        </div>
    )
}
```

---

## 4. Lưu Ý Quan Trọng (Best Practices)

1.  **Stop Propagation:** Quan trọng nhất là xử lý sự kiện click. Vì `ProductCard` thường được bọc trong thẻ `Link` (hoặc có `onClick` chuyển trang), nên nút Quick View phải có `e.stopPropagation()` và `e.preventDefault()` để ngăn trình duyệt chuyển trang khi bấm nút xem nhanh.
2.  **Scroll Lock:** Khi Modal mở, nên chặn cuộn trang chính (`document.body.style.overflow = 'hidden'`) để trải nghiệm tốt hơn (đã có trong code mẫu Modal).
3.  **Animaton:** Sử dụng `animate-in` của Tailwind (nếu có plugin `tailwindcss-animate`) hoặc CSS transition thủ công để Modal hiện ra mượt mà, không bị "giật cục".

Chúc bạn code vui vẻ! 🚀
