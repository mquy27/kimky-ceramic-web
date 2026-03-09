import { client } from "@/sanity/lib/client";
import { PRODUCT_LIST_QUERY, PRODUCT_PAGE_INITIAL_QUERY } from "@/sanity/lib/queries";
import Image from "next/image";
import Breadcrumb from "@/components/shared/Breadcrumb";
import ProductList from "@/components/product/ProductList";
import { Suspense } from "react";
import { notFound } from "next/navigation";

const CATEGORY_TITLE_QUERY = `*[_type == "category" && slug.current == $slug][0].title`;

export default async function CategoryPage({ params }: { params: Promise<{ category: string, locale: string }> }) {
    const { category, locale } = await params;

    // Fetch Category Title & Products song song
    const [categoryTitle, initialProducts] = await Promise.all([
        client.fetch(CATEGORY_TITLE_QUERY, { slug: category }),
        client.fetch(PRODUCT_LIST_QUERY, { categorySlug: category, collectionSlug: null, searchSlug: null, start: 0, end: 8, locale })
    ]);

    if (!categoryTitle) return notFound();

    return (
        <div className="container mx-auto px-2.5 md:px-5 lg:px-30 py-8">
            <Breadcrumb items={[
                { label: "Sản phẩm", href: "/product" },
                { label: categoryTitle, href: `/product/${category}` }
            ]} />
            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 border-l-4 border-secondary pl-4">
                {categoryTitle}
            </h1>

            <Suspense fallback={<div>Đang tải sản phẩm...</div>}>
                <ProductList initialProducts={initialProducts} categorySlug={category} />
            </Suspense>
        </div>
    );
}