
import { sanityFetch } from "@/sanity/lib/live";
import { COLLECTION_PAGE_QUERY } from "@/sanity/lib/queries";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/shared/Breadcrumb";
import ProductList from "@/components/product/ProductList";
import { Suspense } from "react";
import { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";

interface CollectionPageProps {
    params: Promise<{ slug: string, locale: string }>;
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
    const { slug, locale } = await params;
    const { data: data } = await sanityFetch({ 
        query: COLLECTION_PAGE_QUERY, 
        params: { slug, locale } 
    });
    
    const collection = data?.collection;

    if (!collection) {
        return {
            title: locale === 'vi' ? 'Không tìm thấy bộ sưu tập' : 'Collection Not Found',
        }
    }

    const title = `${collection.title} - Kim Ky Ceramic`;
    const description = collection.description || collection.subtitle || (locale === 'vi' 
        ? `Khám phá bộ sưu tập ${collection.title} tại Kim Kỳ Ceramics.` 
        : `Explore the ${collection.title} collection at Kim Ky Ceramics.`);

    const viTranslation = collection.translations?.find((t: any) => t.locale === 'vi');
    const enTranslation = collection.translations?.find((t: any) => t.locale === 'en');

    const viSlug = viTranslation?.slug || slug;
    const enSlug = enTranslation?.slug || slug;

    return {
        title,
        description,
        alternates: {
            canonical: `/${locale}/collection/${slug}`,
            languages: {
                'vi-VN': `/vi/collection/${viSlug}`,
                'en-US': `/en/collection/${enSlug}`,
            },
        },
        openGraph: {
            title,
            description,
            type: 'website',
            locale: locale === 'vi' ? 'vi_VN' : 'en_US',
            images: collection.imageUrl ? [{ url: collection.imageUrl }] : [],
        }
    }
}

export default async function CollectionPage({ params }: CollectionPageProps) {
    const { slug, locale } = await params;
    const isVi = locale === 'vi';
    const { data: data } = await sanityFetch({ 
        query: COLLECTION_PAGE_QUERY, 
        params: { slug, locale } 
    });
    const { collection: collectionInfo, products } = data || {};

    if (!collectionInfo) return notFound();

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: collectionInfo.title,
        description: collectionInfo.description || collectionInfo.subtitle,
        image: collectionInfo.imageUrl,
        url: `https://www.kimky.vn/${locale}/collection/${slug}`,
        mainEntity: {
            '@type': 'ItemList',
            numberOfItems: products?.length || 0,
            itemListElement: products?.map((product: any, index: number) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: `https://www.kimky.vn/${locale}/product/${product.categorySlug}/${product.slug}`
            }))
        }
    }

    return (
        <div className="container mx-auto px-2.5 md:px-5 lg:px-30 py-8">
            <JsonLd data={jsonLd} />
            <Breadcrumb items={[
                { label: isVi ? "Sản phẩm" : "Products", href: "/product" },
                { label: collectionInfo.title, href: `/collection/${slug}` }
            ]} />
            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 border-l-4 border-secondary pl-4">
                {collectionInfo.title}
            </h1>
            <Suspense fallback={<div>{isVi ? "Đang tải sản phẩm..." : "Loading products..."}</div>}>
                <ProductList initialProducts={products} categorySlug={null} collectionSlug={slug} />
            </Suspense>
        </div>
    );
}