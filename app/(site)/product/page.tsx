import { client } from "@/sanity/lib/client";
import { groq } from "next-sanity";
import { PRODUCT_PAGE_DATA_QUERY } from "@/sanity/lib/queries";
import { Filter, ChevronDown } from "lucide-react";
import Image from "next/image";
import ProductCard from "@/components/product/ProductCard";
import CategoryList from "@/components/home/CategoryList";
import CollectionList from "@/components/home/CollectionList";

export const revalidate = 60;

export default async function ProductPage() {
    const { products, settings } = await client.fetch(PRODUCT_PAGE_DATA_QUERY);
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
                </div>

            </div>
            <div className="mb-8 block">
                <CategoryList />
            </div>
            <div className="mb-12 block">
                <CollectionList />
            </div>

            {/* <section className="container mx-auto px-2.5 md:px-5 lg:px-30 mb-20">
                {products && products.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {products.map((product: any) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-500 py-10">Chưa có sản phẩm nào.</div>
                )}
            </section> */}
        </>
    )
}