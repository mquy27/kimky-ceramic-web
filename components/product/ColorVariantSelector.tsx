"use client";
import { useTranslations } from "next-intl";
import { useProductVariant } from "./ProductVariantContext";

interface ColorVariant {
    name: string;
    colorValue: string | { hex: string };
    images?: any[];
}

export default function ColorVariantSelector({ variants }: { variants?: ColorVariant[] }) {
    const t = useTranslations('Product');
    const { selectedVariant, setSelectedVariant } = useProductVariant();

    // Default selection is handled by the provider

    if (!variants || variants.length === 0) return null;

    return (
        <div className="flex flex-col gap-3 mt-4 mb-2">
            <span className="text-sm md:text-base font-semibold text-gray-900">{t('colour') || "Colour"}</span>
            <div className="flex items-center gap-4">
                {variants.map((color) => {
                    const isActive = selectedVariant?.name === color.name;
                    return (
                        <button
                            key={color.name}
                            onClick={() => setSelectedVariant(isActive ? null : color)}
                            className="flex flex-col items-center gap-2 group outline-none"
                            aria-label={`Select ${color.name}`}
                        >
                            <div 
                                className="w-8 h-8 rounded-full border border-gray-200/80 shadow-sm transition-transform duration-200 group-hover:scale-110"
                                style={{ backgroundColor: typeof color.colorValue === 'string' ? color.colorValue : color.colorValue?.hex }}
                            />
                            <div className={`h-[2px] bg-gray-900 transition-all duration-300 ${isActive ? 'w-5' : 'w-0'}`} />
                        </button>
                    );
                })}
            </div>
            
            <p className="text-sm text-gray-500 mt-1">
                {selectedVariant?.name}
            </p>
        </div>
    );
}
