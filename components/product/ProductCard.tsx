"use client"

import Image from "next/image";
import { Link } from "@/i18n/routing";
import { Eye } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

interface ProductCardProps {
    product: {
        _id: string;
        name: string;
        slug: string;
        imageUrl: string;
        category: string;
        categorySlug: string; // Added categorySlug
        isBestSeller: boolean;
        price?: string;
        specs: {
            dimensions: string;
            material: string;
            collection: string;
        };
    };
    onQuickView?: (product: any) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
    const locale = useLocale();
    const t = useTranslations("Product");
    const isVi = locale === 'vi';
    const isVideo = (url: string) => url ? /\.(mp4|webm|ogg|mov)$/i.test(url) : false;
    const mediaIsVideo = isVideo(product.imageUrl);

    return (
        <article itemScope itemType="https://schema.org/Product" className="group relative h-full font-noto-sans">
            {onQuickView && (
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation(); // Stop propagation to prevent Link click
                        onQuickView?.(product);
                    }}
                    aria-label={isVi ? `Xem nhanh ${product.name}` : `Quick view: ${product.name}`}
                    className="absolute top-3 right-3 z-10 p-2 bg-white/80 rounded-full hover:bg-gray-100 transition-colors md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
                >
                    <Eye className="w-4 h-4 md:w-5 md:h-5 text-gray-500" aria-hidden="true" />
                </button>
            )}
            <Link 
                href={`/product/${product.categorySlug}/${product.slug}`} 
                className="flex flex-col h-full w-full" 
                itemProp="url" 
                title={isVi ? `Xem chi tiết ${product.name}` : `View details: ${product.name}`}
            >
                <figure className="relative w-full aspect-4/5 overflow-hidden rounded-xl bg-secondary mb-3 m-0 shrink-0">
                    {product.imageUrl ? (
                        mediaIsVideo ? (
                            <video
                                src={product.imageUrl}
                                className="w-full h-full object-cover cursor-pointer transition-transform duration-300 group-hover:scale-105"
                                muted
                                playsInline
                                preload="metadata"
                            />
                        ) : (
                            <Image
                                src={product.imageUrl}
                                alt={product.name}
                                fill
                                className="object-cover cursor-pointer transition-transform duration-300 group-hover:scale-105"
                                itemProp="image"
                                sizes="(max-width: 768px) 50vw, 33vw"
                                quality={90}
                            />
                        )
                    ) : (
                        <div className="flex items-center justify-center h-full w-full">
                            <span className="text-gray-500 opacity-60">{isVi ? "Chưa có hình ảnh" : "No image available"}</span>
                        </div>
                    )}
                </figure>
                <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                        <h3 className="text-sm md:text-base lg:text-lg font-semibold text-secondary truncate" itemProp="name">
                            {product.name}
                        </h3>
                        <p className="text-xs md:text-sm lg:text-base text-secondary font-medium" itemProp="category">
                            {product.category}
                        </p>
                        <p className="text-sm font-bold text-gray-800 mt-1">
                            {product.price || t('contactForPrice')}
                        </p>
                    </div>
                    <span className="shrink-0 text-xs md:text-sm text-white bg-secondary-button px-3 py-1 md:px-4 md:py-1.5 rounded-full" aria-hidden="true">
                        {isVi ? "Chi tiết" : "Details"}
                    </span>
                </div>
            </Link>
        </article>
    );
} 