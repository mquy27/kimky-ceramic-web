"use client";

import Image from "next/image";
import { useState, useRef, MouseEvent, useEffect } from "react";
import { createPortal } from "react-dom";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

interface ProductImageZoomProps {
    src: string;
    alt: string;
    priority?: boolean;
    sizes?: string;
}

export default function ProductImageZoom({ src, alt, priority = false, sizes = "100vw" }: ProductImageZoomProps) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const [magnifierStyle, setMagnifierStyle] = useState({
        display: 'none',
        top: 0,
        left: 0,
        backgroundPosition: '0% 0%'
    });
    
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;
        
        if (window.innerWidth < 768) return;

        const { left, top, width, height } = containerRef.current.getBoundingClientRect();
        
        const x = e.clientX - left;
        const y = e.clientY - top;
        
        const xPercent = (x / width) * 100;
        const yPercent = (y / height) * 100;

        const MAGNIFIER_SIZE = 350;
        const OFFSET = 20;

        let magnifierX = e.clientX + OFFSET;
        let magnifierY = e.clientY - (MAGNIFIER_SIZE / 2);

        if (magnifierX + MAGNIFIER_SIZE > window.innerWidth) {
            magnifierX = e.clientX - OFFSET - MAGNIFIER_SIZE;
        }

        if (magnifierY + MAGNIFIER_SIZE > window.innerHeight) {
            magnifierY = window.innerHeight - MAGNIFIER_SIZE - OFFSET;
        }
        if (magnifierY < OFFSET) {
            magnifierY = OFFSET;
        }

        setMagnifierStyle({
            display: 'block',
            top: magnifierY,
            left: magnifierX,
            backgroundPosition: `${xPercent}% ${yPercent}%`,
        });
    };

    const handleMouseLeave = () => {
        setMagnifierStyle((prev) => ({ ...prev, display: 'none' }));
    };

    return (
        <div className="w-full h-full">
            {/* Desktop View with Hover Magnifier */}
            <div 
                ref={containerRef}
                className="hidden md:block relative w-full h-full cursor-zoom-in group"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                <Image
                    src={src}
                    alt={alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes={sizes}
                    priority={priority}
                    quality={90}
                />
                
                {mounted && magnifierStyle.display === 'block' && createPortal(
                    <div 
                        className="fixed z-9999 pointer-events-none rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden"
                        style={{
                            display: magnifierStyle.display,
                            top: `${magnifierStyle.top}px`,
                            left: `${magnifierStyle.left}px`,
                            width: '350px',
                            height: '350px',
                            backgroundImage: `url(${src})`,
                            backgroundRepeat: 'no-repeat',
                            backgroundSize: '400%', 
                            backgroundPosition: magnifierStyle.backgroundPosition,
                        }}
                    />,
                    document.body
                )}
            </div>

            {/* Mobile/Tablet View with Pinch-to-Zoom */}
            <div className="md:hidden block w-full h-full relative">
                <TransformWrapper
                    initialScale={1}
                    minScale={1}
                    maxScale={4}
                    centerOnInit
                    wheel={{ disabled: true }}
                >
                    <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full">
                        <div className="w-full h-full aspect-square relative">
                            <Image
                                src={src}
                                alt={alt}
                                fill
                                className="object-cover"
                                sizes={sizes}
                                priority={priority}
                                quality={90}
                            />
                        </div>
                    </TransformComponent>
                </TransformWrapper>
            </div>
        </div>
    );
}
