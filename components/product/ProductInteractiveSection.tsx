"use client";
import ProductGallery from "@/components/product/ProductGallery";
import ColorVariantSelector from "@/components/product/ColorVariantSelector";
import { useState } from "react";

interface ColorVariant {
    name: string;
    hexCode: string | { hex: string };
    images?: string[];
}

interface Props {
    initialImages: string[];
    productName: string;
    colorVariants: ColorVariant[];
    children: React.ReactNode;
}

export default function ProductInteractiveSection({ initialImages, productName, colorVariants, children }: Props) {
    // Default to the first color variant if it exists
    const [selectedVariant, setSelectedVariant] = useState<ColorVariant | null>(colorVariants?.[0] || null);

    // active images: use the variant's images if it has any, otherwise fallback to main product images
    const displayImages = selectedVariant?.images && selectedVariant.images.length > 0 
        ? selectedVariant.images 
        : initialImages;

    return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16">
            <ProductGallery images={displayImages} productName={productName} />
            <div className="md:col-span-5 relative">
                <div className="sticky top-24 flex flex-col justify-center gap-2 md:gap-4 lg:gap-8 h-fit">
                    {children}
                </div>
            </div>
        </div>
    );
}
