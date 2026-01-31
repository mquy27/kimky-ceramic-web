"use client"

import Image from "next/image";
import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface ProductGalleryProps {
    images: string[];
    productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState(0);

    return (
        <div className="md:col-span-7 h-fit">

            <div className="block md:hidden">
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-gray-100 shadow-sm mb-4">
                    <Image
                        src={images[selectedIndex]}
                        alt={`${productName} - Main`}
                        fill
                        className="object-cover transition-all duration-500"
                        priority
                    />
                </div>

                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x">
                    {images.map((img, idx) => (
                        <button
                            key={idx}
                            onClick={() => setSelectedIndex(idx)}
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
                            />
                        </ScrollReveal>
                    )
                })}
            </div>
        </div>
    );
}
