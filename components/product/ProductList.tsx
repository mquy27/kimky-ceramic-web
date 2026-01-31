import { client } from "@/sanity/lib/client";
import { PRODUCT_LIST_QUERY } from "@/sanity/lib/queries";
import ProductCard from "./ProductCard";

interface ProductListProps {
    categorySlug: string | null;
}

export default async function ProductList({ categorySlug }: ProductListProps) {
    const products = await client.fetch(PRODUCT_LIST_QUERY, { categorySlug }, { cache: 'no-store' });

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
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 animate-in fade-in duration-500">
            {products.map((product: any) => (
                <ProductCard key={product._id} product={product} />
            ))}
        </div>
    );
}
