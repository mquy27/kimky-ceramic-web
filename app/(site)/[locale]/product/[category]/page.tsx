import { sanityFetch } from "@/sanity/lib/live";
import { PRODUCT_LIST_QUERY, PRODUCT_PAGE_INITIAL_QUERY } from "@/sanity/lib/queries";
import Image from "next/image";
import Breadcrumb from "@/components/shared/Breadcrumb";
import ProductList from "@/components/product/ProductList";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { groq } from "next-sanity";

const CATEGORY_DATA_QUERY = groq`*[_type == "category" && slug.current == $slug && (language == $locale || !defined(language))][0]{
    title,
    "translations": *[_type == "translation.metadata" && references(^._id)][0].translations[]{
        "locale": _key,
        "slug": value->slug.current
    }
}`;

interface CategoryPageProps {
    params: Promise<{ category: string, locale: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { category, locale } = await params;
    const { data: categoryData } = await sanityFetch({ 
        query: CATEGORY_DATA_QUERY, 
        params: { slug: category, locale } 
    });

    if (!categoryData || !categoryData.title) {
        return {
            title: locale === 'vi' ? 'Không tìm thấy danh mục' : 'Category Not Found',
        }
    }

    const title = `${categoryData.title} | Kim Kỳ Ceramics`;
    const description = locale === 'vi' 
        ? `Khám phá các sản phẩm gốm sứ thuộc danh mục ${categoryData.title} tại Kim Kỳ Ceramics.` 
        : `Discover ceramic products in the ${categoryData.title} category at Kim Ky Ceramics.`;

    const viTranslation = categoryData.translations?.find((t: any) => t.locale === 'vi');
    const enTranslation = categoryData.translations?.find((t: any) => t.locale === 'en');

    const viSlug = viTranslation?.slug || category;
    const enSlug = enTranslation?.slug || category;

    return {
        title,
        description,
        alternates: {
            canonical: `/${locale}/product/${category}`,
            languages: {
                'vi-VN': `/vi/product/${viSlug}`,
                'en-US': `/en/product/${enSlug}`,
            },
        },
        openGraph: {
            title,
            description,
            type: 'website',
            locale: locale === 'vi' ? 'vi_VN' : 'en_US',
        }
    }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { category, locale } = await params;
    const isVi = locale === 'vi';

    const [{ data: categoryData }, { data: initialProducts }] = await Promise.all([
        sanityFetch({ query: CATEGORY_DATA_QUERY, params: { slug: category, locale } }),
        sanityFetch({ query: PRODUCT_LIST_QUERY, params: { categorySlug: category, collectionSlug: null, searchSlug: null, start: 0, end: 8, locale } })
    ]);

    if (!categoryData || !categoryData.title) return notFound();

    return (
        <div className="container mx-auto px-2.5 md:px-5 lg:px-30 py-8">
            <Breadcrumb items={[
                { label: isVi ? "Sản phẩm" : "Products", href: "/product" },
                { label: categoryData.title, href: `/product/${category}` }
            ]} />
            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 border-l-4 border-secondary pl-4">
                {categoryData.title}
            </h1>

            <Suspense fallback={<div>{isVi ? "Đang tải sản phẩm..." : "Loading products..."}</div>}>
                <ProductList initialProducts={initialProducts} categorySlug={category} />
            </Suspense>
        </div>
    );
}