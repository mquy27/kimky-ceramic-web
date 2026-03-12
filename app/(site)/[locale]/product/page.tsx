
import { sanityFetch } from "@/sanity/lib/live";
import { groq } from "next-sanity";
import { PRODUCT_PAGE_INITIAL_QUERY, PRODUCT_LIST_QUERY } from "@/sanity/lib/queries";
import { Filter, ChevronDown } from "lucide-react";
import Image from "next/image";
import CategoryList from "@/components/home/CategoryList";
import CollectionList from "@/components/home/CollectionList";
import ProductFilter from "@/components/product/ProductFilter";
import ProductList from "@/components/product/ProductList";
import { Suspense } from "react";
import { Metadata } from "next";

export const revalidate = 60;

interface ProductPageProps {
    params: Promise<{ locale: string }>
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function generateMetadata({ searchParams, params }: ProductPageProps): Promise<Metadata> {
    const resolvedSearchParams = await searchParams;
    const { locale } = await params;
    const categorySlug = typeof resolvedSearchParams.category === 'string' ? resolvedSearchParams.category : null;
    const collectionSlug = typeof resolvedSearchParams.collection === 'string' ? resolvedSearchParams.collection : null;
    const searchSlug = typeof resolvedSearchParams.search === 'string' ? resolvedSearchParams.search : null;

    const metadataQuery = groq`{
        "category": *[_type == "category" && slug.current == $categorySlug && (language == $locale || !defined(language))][0].title,
        "collection": *[_type == "collection" && slug.current == $collectionSlug && (language == $locale || !defined(language))][0].title,
        "settings": coalesce(
            *[_type == "productPage" && (language == $locale || !defined(language))][0],
            *[_type == "productPage"][0]
        ) { title, description, "image": bannerImage.asset->url }
    }`;

    const { data } = await sanityFetch({ 
        query: metadataQuery, 
        params: { categorySlug, collectionSlug, locale } 
    });

    const isVi = locale === 'vi';
    let title = data.settings?.title || (isVi ? "Sản phẩm" : "Products");
    const description = data.settings?.description || (isVi ? "Danh sách sản phẩm gốm sứ thủ công Kim Kỳ Ceramics." : "List of handcrafted ceramic products by Kim Ky Ceramics.");

    if (searchSlug) {
        title = isVi ? `Tìm kiếm: "${searchSlug}"` : `Search: "${searchSlug}"`;
    } else if (data.category && data.collection) {
        title = `${data.category} - ${isVi ? 'BST' : 'Collection'} ${data.collection}`;
    } else if (data.category) {
        title = data.category;
    } else if (data.collection) {
        title = `${isVi ? 'BST' : 'Collection'} ${data.collection}`;
    }

    const fullTitle = `${title} | Kim Kỳ Ceramics`;

    return {
        title: fullTitle,
        description,
        alternates: {
            canonical: `/${locale}/product`,
            languages: {
                'vi-VN': '/vi/product',
                'en-US': '/en/product',
            },
        },
        openGraph: {
            title: fullTitle,
            description,
            images: data.settings?.image ? [{ url: data.settings.image }] : [],
            locale: isVi ? 'vi_VN' : 'en_US',
            type: 'website',
        }
    }
}

export default async function ProductPage({ searchParams, params }: ProductPageProps) {
    const resolvedSearchParams = await searchParams;
    const { locale } = await params;

    const rawCategory = resolvedSearchParams.category;
    const categorySlug = (typeof rawCategory === 'string' && rawCategory !== '') ? rawCategory : null;

    const rawCollection = resolvedSearchParams.collection;
    const collectionSlug = (typeof rawCollection === 'string' && rawCollection !== '') ? rawCollection : null;

    const rawSearch = resolvedSearchParams.search;
    const searchSlug = (typeof rawSearch === 'string' && rawSearch !== '') ? rawSearch : null;

    const [{ data: initialData }, { data: initialProducts }] = await Promise.all([
        sanityFetch({ query: PRODUCT_PAGE_INITIAL_QUERY, params: { locale } }),
        sanityFetch({ query: PRODUCT_LIST_QUERY, params: { categorySlug, collectionSlug, searchSlug, start: 0, end: 8, locale } })
    ]);
    
    const { settings, categories, collections } = initialData;

    return (
        <div className="font-noto-sans">
            <div className="relative w-full h-[500px] md:h-[600px] mb-5 md:mb-[60px] lg:mb-[110px] flex items-end justify-center pb-15 bg-button">
                {settings?.bannerImage ? (
                    <>
                        <Image
                            src={settings.bannerImage}
                            alt={settings.title}
                            fill
                            className="object-cover opacity-70"
                            priority
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black to-transparent"></div>
                    </>
                ) : (
                    <div className="absolute inset-0 bg-linear-to-r from-button to-black opacity-70">

                    </div>
                )}

                <div className="relative z-10 container mx-auto px-10 md:px-[60px] text-center text-white font-noto-sans">
                    <h1 className="text-2xl min-[768px]:text-[40px] lg:text-[64px] font-bold mb-2" itemProp="name">
                        {settings?.title || "Sản phẩm của chúng tôi"}
                    </h1>
                    {settings?.description && (
                        <p className="text-base md:text-lg lg:text-xl font-light opacity-90 mt-2 max-w-2xl mx-auto">
                            {settings.description}
                        </p>
                    )}
                </div>

            </div>

            <div className="mb-8 block">
                <CategoryList locale={locale} />
            </div>

            <div className="mb-12 block">
                <CollectionList locale={locale} />
            </div>

            <div className="container mx-auto px-2.5 md:px-5 lg:px-30 mb-8">
                <ProductFilter categories={categories} collections={collections} />
            </div>

            <section className="container mx-auto px-2.5 md:px-5 lg:px-30 mb-20">
                <Suspense key={`${categorySlug}-${collectionSlug}-${searchSlug}`} fallback={<div className="h-96 flex items-center justify-center text-gray-500">Đang tải sản phẩm...</div>}>
                    <ProductList initialProducts={initialProducts} categorySlug={categorySlug} collectionSlug={collectionSlug} searchSlug={searchSlug} />
                </Suspense>
            </section>

            {settings?.bottomBannerImg && (
                <div className="relative w-[95%] lg:w-[90%] h-[400px] mx-auto mb-5 md:mb-[60px] lg:mb-[110px] flex items-end justify-center pb-15 bg-button rounded-xl overflow-hidden">
                    <Image
                        src={settings.bottomBannerImg}
                        alt={settings.title}
                        fill
                        className="object-cover opacity-100"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/30"></div>
                </div>
            )}
        </div>
    );
}