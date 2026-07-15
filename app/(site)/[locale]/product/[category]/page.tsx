import { sanityFetch } from "@/sanity/lib/live";
import { PRODUCT_LIST_QUERY, PRODUCT_PAGE_INITIAL_QUERY } from "@/sanity/lib/queries";
import Image from "next/image";
import Breadcrumb from "@/components/shared/Breadcrumb";
import ProductList from "@/components/product/ProductList";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { groq } from "next-sanity";

const CATEGORY_TITLE_QUERY = groq`*[_type == "category" && slug.current == $slug && (language == $locale || !defined(language))][0].title`;

interface CategoryPageProps {
    params: Promise<{ category: string, locale: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { category, locale } = await params;
    const { data: categoryTitle } = await sanityFetch({ 
        query: CATEGORY_TITLE_QUERY, 
        params: { slug: category, locale } 
    });

    if (!categoryTitle) {
        return {
            title: locale === 'vi' ? 'Không tìm thấy danh mục' : 'Category Not Found',
        }
    }

    const title = `${categoryTitle} | Kim Kỳ Ceramics`;
    const description = locale === 'vi' 
        ? `Khám phá các sản phẩm gốm sứ thuộc danh mục ${categoryTitle} tại Kim Kỳ Ceramics.` 
        : `Discover ceramic products in the ${categoryTitle} category at Kim Ky Ceramics.`;

    return {
        title,
        description,
        alternates: {
            canonical: `/${locale}/product/${category}`,
            languages: {
                'vi-VN': `/vi/product/${category}`,
                'en-US': `/en/product/${category}`,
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

    const [{ data: categoryTitle }, { data: initialProducts }] = await Promise.all([
        sanityFetch({ query: CATEGORY_TITLE_QUERY, params: { slug: category, locale } }),
        sanityFetch({ query: PRODUCT_LIST_QUERY, params: { categorySlug: category, collectionSlug: null, searchSlug: null, start: 0, end: 8, locale } })
    ]);

    if (!categoryTitle) return notFound();

    return (
        <div className="container mx-auto px-2.5 md:px-5 lg:px-30 py-8">
            <Breadcrumb items={[
                { label: isVi ? "Sản phẩm" : "Products", href: "/product" },
                { label: categoryTitle, href: `/product/${category}` }
            ]} />
            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 border-l-4 border-secondary pl-4">
                {categoryTitle}
            </h1>

            <Suspense fallback={<div>{isVi ? "Đang tải sản phẩm..." : "Loading products..."}</div>}>
                <ProductList initialProducts={initialProducts} categorySlug={category} />
            </Suspense>
        </div>
    );
}