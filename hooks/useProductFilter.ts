import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export function useProductFilter() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // 1. Hàm lấy giá trị hiện tại từ URL
    const getFilterValue = useCallback((key: string) => {
        return searchParams.get(key);
    }, [searchParams]);

    // 2. Hàm cập nhật URL (Dùng cho Desktop - Áp dụng ngay)
    const setFilter = useCallback((key: string, value: string | null) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }

        // Reset về trang 1 khi thay đổi bộ lọc để tránh lỗi logic phân trang
        // (Ví dụ: đang ở trang 5 mà lọc xong chỉ còn 2 trang -> lỗi nếu không reset)
        // params.delete('page'); // Nếu bạn có dùng phân trang dạng query param

        router.push(`/product?${params.toString()}`, { scroll: false });
    }, [searchParams, router]);

    return {
        getFilterValue,
        setFilter,
        searchParams // Trả về nguyên object để Mobile có thể clone ra dùng
    };
}
