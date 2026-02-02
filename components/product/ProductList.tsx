"use client"
import { fetchMoreProducts } from "@/app/action";
import ProductCard from "./ProductCard";
import ScrollReveal from "../ui/ScrollReveal";
import { useState } from "react";
interface ProductListProps {
    initialProducts: any[];
    categorySlug?: string | null;
    collectionSlug?: string | null;
}

export default function ProductList({ initialProducts, categorySlug, collectionSlug }: ProductListProps) {
    const [products, setProducts] = useState(initialProducts);
    const [hasMore, setHasMore] = useState(true);
    const loadMore = async () => {
        const currentLength = products.length;
        const newProducts = await fetchMoreProducts(currentLength, currentLength + 9, categorySlug, collectionSlug);

        if (newProducts.length === 0) {
            setHasMore(false);
        } else {
            setProducts([...products, ...newProducts]);
        }
    }
    if (!products || products.length === 0) {
        return (
            <div className="text-center text-gray-500 py-10 fade-in">
                {categorySlug
                    ? `Không tìm thấy sản phẩm nào trong danh mục này.`
                    : `Chưa có sản phẩm nào.`}
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center gap-15 md:gap-20 lg:gap-[110px] mb-15">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 animate-in fade-in duration-500 w-full">
                {products.map((product: any, index: number) => (
                    <ScrollReveal key={`${product._id}-${index}`} className="h-full" delay={100}>
                        <ProductCard product={product} />
                    </ScrollReveal>
                ))}
            </div>

            {hasMore ? (
                <button
                    onClick={loadMore}
                    className="cursor-pointer text-secondary hover:text-black font-medium underline underline-offset-4 transition-colors duration-300 text-xl md:text-3xl"
                >
                    Xem thêm
                </button>
            ) : (
                <p className="text-gray-400 text-lg md:text-2xl">Đã hiển thị hết sản phẩm</p>
            )}
        </div>
    );
}
