import { client } from "@/sanity/lib/client";
import { PRODUCT_DETAILS_QUERY } from "@/sanity/lib/queries";
import { PortableText } from "@portabletext/react";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/shared/Breadcrumb";
import SimilarProduct from "@/components/product/SimilarProduct";
import ProductGallery from "@/components/product/ProductGallery";
import Link from "next/link";
import { Phone } from "lucide-react";
export const revalidate = 60;

interface ProductDetailPageProps {
    params: Promise<{
        category: string;
        slug: string;
    }>
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
    const { slug } = await params;
    const product = await client.fetch(PRODUCT_DETAILS_QUERY, { slug });
    const images = product.images || [];

    if (!product) {
        return notFound();
    }

    return (
        <div className="container mx-auto px-2.5 md:px-5 lg:px-30 py-10 fade-in animate-in">
            <Breadcrumb items={[
                { label: "Sản phẩm", href: "/product" },
                { label: product.category, href: `/product/${product.categorySlug}` },
                { label: product.name, href: `/product/${product.categorySlug}/${product.slug}` }
            ]} />
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16">
                <ProductGallery images={images} productName={product.name} />
                <div className="md:col-span-5 relative">
                    <div className="sticky top-24 flex flex-col justify-center gap-2 md:gap-4 lg:gap-8 h-fit">
                        <div>
                            <span className="text-white font-medium px-3 py-1 bg-secondary-button/80 rounded-full text-xs md:text-sm lg:text-lg">
                                {product.category}
                            </span>
                        </div>

                        <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold text-gray-900 font-primary">
                            {product.name}
                        </h1>
                        {product.specs && (
                            <ul className="space-y-3 text-gray-600">
                                {product.specs.dimensions && (
                                    <li className="flex items-center gap-3">
                                        <span className="font-semibold text-gray-800 min-w-[100px]">Kích thước:</span>
                                        <span>{product.specs.dimensions}</span>
                                    </li>
                                )}
                                {product.specs.material && (
                                    <li className="flex items-center gap-3">
                                        <span className="font-semibold text-gray-800 min-w-[100px]">Chất liệu:</span>
                                        <span>{product.specs.material}</span>
                                    </li>
                                )}
                                {product.specs.collection && (
                                    <li className="flex items-center gap-3">
                                        <span className="font-semibold text-gray-800 min-w-[100px]">Bộ sưu tập:</span>
                                        <span>{product.specs.collection}</span>
                                    </li>
                                )}
                            </ul>
                        )}

                        {product.description_product && (
                            <div className="prose prose-gray max-w-none text-gray-600 border-t pt-6">
                                <h3 className="text-lg font-bold text-gray-800 mb-2">Mô tả chi tiết</h3>
                                <PortableText value={product.description_product} />
                            </div>
                        )}

                        <div className="mt-8 flex gap-4">
                            <Link href={"https://zalo.me/0366666666"} target="_blank" className=" bg-secondary-button/80 hover:bg-secondary-button cursor-pointer text-white font-bold py-3 px-11 md:py-2 md:px-9 flex items-center md:text-base rounded-full transition-all transform active:scale-95">
                                Tư vấn qua Zalo
                            </Link>
                            <Link href={"tel:0366666666"} target="_blank" className=" bg-green-400 hover:bg-green-500 cursor-pointer text-white font-bold p-4 rounded-full transition-all transform active:scale-95">
                                <Phone className="w-5 h-5 font-bold" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <SimilarProduct categorySlug={product.categorySlug} currentSlug={product.slug} />
        </div>
    );
}
