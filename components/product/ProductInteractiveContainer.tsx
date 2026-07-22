"use client";

import { useState } from "react";
import ProductGallery from "@/components/product/ProductGallery";
import ColorVariantSelector from "@/components/product/ColorVariantSelector";

interface Props {
    images: string[];
    productName: string;
    colorVariants: any[];
    children: React.ReactNode;
}

export default function ProductInteractiveContainer({ images, productName, colorVariants, children }: Props) {
    const [selectedVariant, setSelectedVariant] = useState<any>(colorVariants?.[0] || null);
    
    const displayImages = selectedVariant?.images && selectedVariant.images.length > 0
        ? selectedVariant.images
        : images;

    return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16">
            <ProductGallery images={displayImages} productName={productName} />
            <div className="md:col-span-5 relative">
                <div className="sticky top-24 flex flex-col justify-center gap-2 md:gap-4 lg:gap-8 h-fit">
                    {/* The entire children array comes from Server Component page.tsx */}
                    {children}
                </div>
            </div>
        </div>
    );
}
