import { client } from "@/sanity/lib/client";
import { COLLECTION_PAGE_QUERY } from "@/sanity/lib/queries";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/shared/Breadcrumb";
import ProductList from "@/components/product/ProductList";
import { Suspense } from "react";

export default async function CollectionPage({ params }: { params: Promise<{ slug: string, locale: string }> }) {
    const { slug, locale } = await params;
    const data = await client.fetch(COLLECTION_PAGE_QUERY, { slug, locale });
    const { collection: collectionInfo, products } = data || {};

    if (!collectionInfo) return notFound();

    return (
        <div className="container mx-auto px-2.5 md:px-5 lg:px-30 py-8">
            <Breadcrumb items={[
                { label: "Sản phẩm", href: "/product" },
                { label: collectionInfo.title, href: `/collection/${slug}` }
            ]} />
            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 border-l-4 border-secondary pl-4">
                {collectionInfo.title}
            </h1>
            <Suspense fallback={<div>Đang tải sản phẩm...</div>}>
                <ProductList initialProducts={products} categorySlug={null} collectionSlug={slug} />
            </Suspense>
        </div>
    );
}