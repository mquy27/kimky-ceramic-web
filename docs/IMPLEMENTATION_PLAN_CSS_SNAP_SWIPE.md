# Kế hoạch: Thư viện ảnh Vuốt Mobile sử dụng CSS Scroll Snap

## Mục tiêu
Triển khai thư viện ảnh có thể vuốt (swiping) mượt mà, tự nhiên trên trang Chi tiết sản phẩm (Product Detail) cho thiết bị di động bằng cách sử dụng **CSS Scroll Snap**. Giải pháp này giúp tối ưu hóa hiệu năng và không cần cài thêm thư viện nặng.

## Cách tiếp cận kỹ thuật
Chúng ta sẽ tận dụng các thuộc tính `scroll-snap` của CSS để buộc trình duyệt "bắt dính" vào từng hình ảnh khi cuộn. Đồng thời, kết hợp với React state để đồng bộ hóa giữa việc vuốt ảnh và danh sách thumbnail.

## Các bước thực hiện

### 1. Thay đổi Cấu trúc
Chỉnh sửa phần giao diện mobile trong file `components/product/ProductGallery.tsx`.

**Container chứa ảnh:**
- Sử dụng layout `flex` để xếp ảnh theo hàng ngang.
- Bật cuộn ngang: `overflow-x-auto`.
- Ẩn thanh cuộn: `scrollbar-hide` (Tailwind utility hoặc custom CSS).
- Bắt dính (Snapping): `snap-x snap-mandatory`.
- Thêm React `ref` (`galleryRef`) để điều khiển cuộn và đọc vị trí cuộn.

**Các Item (Ảnh slide):**
- Layout: `flex-shrink-0 w-full` (chiếm toàn bộ chiều rộng container).
- Căn chỉnh snap: `snap-center`.

### 2. Logic Đồng bộ

**1. Vuốt cập nhật State (Swipe -> State):**
- Gắn sự kiện `onScroll` vào container.
- Tính toán index hiện tại: `index = Math.round(scrollLeft / clientWidth)`.
- Cập nhật `selectedIndex` nếu index thay đổi.
- *Mẹo*: Điều này đảm bảo khi người dùng vuốt tay, thumbnail tương ứng sẽ sáng lên.

**2. Click Thumbnail cập nhật Scroll (State -> Swipe):**
- Khi click vào thumbnail, thay vì chỉ set state, ta sẽ kích hoạt cuộn.
- Tính toán vị trí đích: `targetLeft = index * clientWidth`.
- Thực thi cuộn: `galleryRef.current.scrollTo({ left: targetLeft, behavior: 'smooth' })`.

### 3. Bản nháp Code (Draft)

```tsx
"use client"
import { useRef, useState, useEffect } from "react";
// ... imports

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const galleryRef = useRef<HTMLDivElement>(null);

    // Xử lý sự kiện cuộn để cập nhật index active
    const handleScroll = () => {
        if (galleryRef.current) {
            const { scrollLeft, clientWidth } = galleryRef.current;
            const newIndex = Math.round(scrollLeft / clientWidth);
            if (newIndex !== selectedIndex) {
                 setSelectedIndex(newIndex);
            }
        }
    };

    // Xử lý khi click vào thumbnail
    const scrollToImage = (index: number) => {
        setSelectedIndex(index); // Cập nhật hình ảnh hiển thị ngay lập tức (cho thumbnail active)
        if (galleryRef.current) {
             const width = galleryRef.current.clientWidth;
             galleryRef.current.scrollTo({
                 left: index * width,
                 behavior: 'smooth'
             });
        }
    };

    return (
        <div className="...">
            {/* Mobile View */}
            <div className="block md:hidden">
                {/* Khu vực vuốt chính */}
                <div 
                    ref={galleryRef}
                    onScroll={handleScroll}
                    className="flex w-full overflow-x-auto snap-x snap-mandatory scrollbar-hide mb-4 rounded-2xl"
                >
                    {images.map((image, index) => (
                        <div key={index} className="flex-shrink-0 w-full h-auto aspect-square relative snap-center bg-gray-100">
                             <Image 
                                src={image} 
                                alt={`${productName} ${index}`}
                                fill
                                className="object-cover"
                             />
                        </div>
                    ))}
                </div>

                {/* Thumbnails (Logic cũ được điều chỉnh để dùng scrollToImage) */}
                 <div className="flex gap-3 ...">
                    {images.map((img, idx) => (
                        <button onClick={() => scrollToImage(idx)} ...>
                           ...
                        </button>
                    ))}
                 </div>
            </div>

            {/* Desktop View (Giữ nguyên) */}
            {/* ... */}
        </div>
    )
}
```

### 4. Kiểm thử (Verification)
- **Hiệu năng**: Đảm bảo cuộn mượt 60fps trên giả lập mobile.
- **Snapping**: Đảm bảo ảnh tự động căn giữa sau khi vuốt thả tay.
- **Đồng bộ**: Kiểm tra thumbnail active có thay đổi khi đang vuốt ảnh chính không.
- **Điều hướng**: Kiểm tra click thumbnail có cuộn mượt ảnh chính đến đúng vị trí không.
