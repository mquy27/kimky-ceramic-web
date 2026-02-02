import { client } from "@/sanity/lib/client";
import { groq } from "next-sanity";
import { PRODUCT_PAGE_INITIAL_QUERY, PRODUCT_LIST_QUERY } from "@/sanity/lib/queries";
import { Filter, ChevronDown } from "lucide-react";
import Image from "next/image";
import CategoryList from "@/components/home/CategoryList";
import CollectionList from "@/components/home/CollectionList";
import ProductFilter from "@/components/product/ProductFilter";
import ProductList from "@/components/product/ProductList";
import { Suspense } from "react";

export const revalidate = 60;

interface ProductPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function ProductPage({ searchParams }: ProductPageProps) {
    const resolvedSearchParams = await searchParams;
    const rawCategory = resolvedSearchParams.category;
    const categorySlug = (typeof rawCategory === 'string' && rawCategory !== '') ? rawCategory : null;

    const { settings, categories } = await client.fetch(PRODUCT_PAGE_INITIAL_QUERY);
    const initialProducts = await client.fetch(PRODUCT_LIST_QUERY, { categorySlug, collectionSlug: null, start: 0, end: 8 });

    return (
        <>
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
                        <div className="absolute inset-0 bg-black/30"></div>
                    </>
                ) : (
                    <div className="absolute inset-0 bg-linear-to-r from-button to-black opacity-70">

                    </div>
                )}

                <div className="relative z-10 container mx-auto px-[60px] text-center text-white">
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
                <CategoryList />
            </div>

            <div className="mb-12 block">
                <CollectionList />
            </div>

            <div className="container mx-auto px-2.5 md:px-5 lg:px-30 mb-8">
                <ProductFilter categories={categories} />
            </div>

            <section className="container mx-auto px-2.5 md:px-5 lg:px-30 mb-20">
                <Suspense key={categorySlug} fallback={<div className="h-96 flex items-center justify-center text-gray-500">Đang tải sản phẩm...</div>}>
                    <ProductList initialProducts={initialProducts} categorySlug={categorySlug} />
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
        </>
    );
}