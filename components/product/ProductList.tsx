"use client"
import { fetchMoreProducts } from "@/app/action";
import ProductCard from "./ProductCard";
import ScrollReveal from "../ui/ScrollReveal";
import { useState } from "react";
import { useLocale } from "next-intl";
import QuickViewModal from "./QuickViewModal";

interface ProductListProps {
    initialProducts: any[];
    categorySlug?: string | null;
    collectionSlug?: string | null;
    searchSlug?: string | null;
}

export default function ProductList({ initialProducts, categorySlug, collectionSlug, searchSlug }: ProductListProps) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    const [products, setProducts] = useState(initialProducts);
    const [hasMore, setHasMore] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    //state for quick view
    const [selectedProduct, setSelectedProduct] = useState(null);

    const loadMore = async () => {
        if (isLoading) return;
        setIsLoading(true);
        try {
            const currentLength = products.length;
            const newProducts = await fetchMoreProducts(currentLength, currentLength + 8, categorySlug, collectionSlug, searchSlug, locale);

            if (newProducts.length === 0) {
                setHasMore(false);
            } else {
                setProducts([...products, ...newProducts]);
            }
        } finally {
            setIsLoading(false);
        }
    }

    if (!products || products.length === 0) {
        return (
            <div role="status" aria-live="polite" className="text-center text-gray-500 py-10 fade-in">
                <p>
                    {categorySlug
                        ? (isVi ? "Không tìm thấy sản phẩm nào trong danh mục này." : "No products found in this category.")
                        : (isVi ? "Chưa có sản phẩm nào." : "No products available yet.")}
                </p>
            </div>
        );
    }

    return (
        <section aria-label={isVi ? "Danh sách sản phẩm" : "Product list"} className="flex flex-col items-center gap-15 md:gap-20 lg:gap-[110px] mb-15">
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 animate-in fade-in duration-500 w-full p-0 m-0 list-none">
                {products.map((product: any, index: number) => (
                    <li key={`${product._id}-${index}`} className="h-full">
                        <ScrollReveal className="h-full" delay={100}>
                            <ProductCard product={product} onQuickView={(product) => setSelectedProduct(product)} />
                        </ScrollReveal>
                    </li>
                ))}
            </ul>
            {selectedProduct && (
                <QuickViewModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
            )}

            {hasMore ? (
                <button
                    onClick={loadMore}
                    disabled={isLoading}
                    aria-label={isVi ? "Tải thêm sản phẩm" : "Load more products"}
                    className="cursor-pointer text-secondary font-bold hover:text-black underline underline-offset-4 transition-colors duration-300 text-xl md:text-3xl flex items-center gap-2"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin h-6 w-6 text-secondary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            {isVi ? "Đang tải..." : "Loading..."}
                        </>
                    ) : (
                        isVi ? "Xem thêm" : "Load more"
                    )}
                </button>
            ) : (
                <p role="status" aria-live="polite" className="text-gray-400 text-lg md:text-2xl">
                    {isVi ? "Đã hiển thị hết sản phẩm" : "All products displayed"}
                </p>
            )}
        </section>
    );
}
