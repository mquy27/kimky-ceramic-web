"use client";

import { createContext, useContext, useState } from "react";

interface ProductVariantContextType {
    selectedVariant: any;
    setSelectedVariant: (variant: any) => void;
}

export const ProductVariantContext = createContext<ProductVariantContextType>({
    selectedVariant: null,
    setSelectedVariant: () => {}
});

export function ProductVariantProvider({ children, initialVariant }: { children: React.ReactNode, initialVariant: any }) {
    const [selectedVariant, setSelectedVariant] = useState<any>(initialVariant);
    
    return (
        <ProductVariantContext.Provider value={{ selectedVariant, setSelectedVariant }}>
            {children}
        </ProductVariantContext.Provider>
    );
}

export function useProductVariant() {
    return useContext(ProductVariantContext);
}
