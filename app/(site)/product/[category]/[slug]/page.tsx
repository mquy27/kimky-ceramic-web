import { client } from "@/sanity/lib/client";
import { PRODUCT_DETAILS_QUERY } from "@/sanity/lib/queries";
import { PortableText } from "@portabletext/react";
import Image from "next/image";
import { notFound } from "next/navigation";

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

    if (!product) {
        return notFound();
    }

    return (
        <div className="container mx-auto px-2.5 md:px-5 lg:px-30 py-10 fade-in animate-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
                {/* Image Gallery Section */}
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-gray-100 shadow-sm">
                    {product.images && product.images[0] ? (
                        <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover"
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-400">
                            No Image
                        </div>
                    )}
                </div>

                {/* Product Info Section */}
                <div className="flex flex-col justify-center">
                    <div className="mb-2">
                        <span className="text-secondary font-medium px-3 py-1 bg-secondary/10 rounded-full text-sm">
                            {product.category}
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-primary">
                        {product.name}
                    </h1>

                    {/* Specs / Bullet Points */}
                    {product.specs && (
                        <div className="space-y-3 mb-8 text-gray-600">
                            {product.specs.dimensions && (
                                <div className="flex items-center gap-3">
                                    <span className="font-semibold text-gray-800 min-w-[100px]">Kích thước:</span>
                                    <span>{product.specs.dimensions}</span>
                                </div>
                            )}
                            {product.specs.material && (
                                <div className="flex items-center gap-3">
                                    <span className="font-semibold text-gray-800 min-w-[100px]">Chất liệu:</span>
                                    <span>{product.specs.material}</span>
                                </div>
                            )}
                            {product.specs.collection && (
                                <div className="flex items-center gap-3">
                                    <span className="font-semibold text-gray-800 min-w-[100px]">Bộ sưu tập:</span>
                                    <span>{product.specs.collection}</span>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Description */}
                    {product.description_product && (
                        <div className="prose prose-gray max-w-none text-gray-600 border-t pt-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-2">Mô tả chi tiết</h3>
                            <PortableText value={product.description_product} />
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="mt-8 flex gap-4">
                        <button className="flex-1 bg-secondary hover:bg-secondary/90 text-white font-bold py-3 px-6 rounded-full transition-all transform active:scale-95 shadow-lg shadow-secondary/30">
                            Liên hệ tư vấn
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
