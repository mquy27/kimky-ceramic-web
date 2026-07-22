"use client"

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

import { useProductVariant } from "./ProductVariantContext";

interface ProductGalleryProps {
    images: string[];
    productName: string;
}

export default function ProductGallery({ images: initialImages, productName }: ProductGalleryProps) {
    const { selectedVariant } = useProductVariant();
    
    // Switch between variant images or default initial images
    const images = selectedVariant?.images && selectedVariant.images.length > 0 
        ? selectedVariant.images 
        : initialImages;

    const [selectedIndex, setSelectedIndex] = useState(0);
    // Reset index when changing color variant
    useEffect(() => {
        setSelectedIndex(0);
        if (galleryRef.current) {
            galleryRef.current.scrollTo({ left: 0 });
        }
    }, [images]);
    const galleryRef = useRef<HTMLDivElement>(null);
    const handleScroll = () => {
        if (galleryRef.current) {
            const { scrollLeft, clientWidth } = galleryRef.current;
            const index = Math.round(scrollLeft / clientWidth);
            if (index !== selectedIndex) {
                setSelectedIndex(index);
            }
        }
    }

    const scrollToImage = (index: number) => {
        setSelectedIndex(index);
        if (galleryRef.current) {
            const { clientWidth } = galleryRef.current;
            galleryRef.current.scrollTo({
                left: index * clientWidth,
                behavior: 'smooth'
            })
        }
    }
    return (
        <div className="md:col-span-7 h-fit">

            <div className="block md:hidden">
                <div
                    ref={galleryRef}
                    onScroll={handleScroll}
                    className="flex w-full overflow-x-auto snap-x snap-mandatory scrollbar-hide mb-4 rounded-2xl"
                >
                    {images.map((image: string, index: number) => (
                        <div key={index} className="flex-shrink-0 w-full h-auto aspect-square relative snap-center bg-gray-100">
                            <Image
                                src={image}
                                alt={`${productName} - Main ${index + 1}`}
                                fill
                                className="object-cover"
                                priority={index === 0}
                                quality={90}
                                sizes="100vw"
                            />
                        </div>
                    ))}
                </div>

                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x">
                    {images.map((img: string, idx: number) => (
                        <button
                            key={idx}
                            onClick={() => scrollToImage(idx)}
                            className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 snap-start transition-all ${selectedIndex === idx ? 'border-secondary-button opacity-100' : 'border-transparent opacity-70'
                                }`}
                        >
                            <Image
                                src={img}
                                alt={`${productName} - Thumb ${idx}`}
                                fill
                                className="object-cover"
                            />
                        </button>
                    ))}
                </div>
            </div>

            <div className="hidden md:grid md:grid-cols-2 gap-4">
                {images.map((image: string, index: number) => {
                    const isLargeDesktop = index % 3 === 0;

                    return (
                        <ScrollReveal
                            key={index}
                            className={`relative aspect-square w-full rounded-2xl overflow-hidden bg-gray-100 shadow-sm ${isLargeDesktop ? 'md:col-span-2' : 'md:col-span-1'}`}
                            delay={index * 100}
                        >
                            <Image
                                src={image}
                                alt={`${productName} - ${index + 1}`}
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-500"
                                sizes={isLargeDesktop ? "60vw" : "30vw"}
                                quality={90}
                            />
                        </ScrollReveal>
                    )
                })}
            </div>
        </div>
    );
}
