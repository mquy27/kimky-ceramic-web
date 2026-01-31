import { client } from "@/sanity/lib/client";
import { groq } from "next-sanity";
import { PRODUCT_PAGE_DATA_QUERY } from "@/sanity/lib/queries";
import { Filter, ChevronDown } from "lucide-react";
import Image from "next/image";
import ProductCard from "@/components/product/ProductCard";
import CategoryList from "@/components/home/CategoryList";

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
            <CategoryList />
        </>
    )
}