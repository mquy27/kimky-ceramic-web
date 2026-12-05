'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}
import { useLocale } from 'next-intl';

interface HeroImageProps {
    image?: string;
    video?: string;
    mediaType?: 'image' | 'video';
    title?: string;
    content?: string;
    caption?: string;
    layout?: 'full' | 'half';
    blockSpacing?: string;
}

import { getSpacingClass } from './spacing';
import LazyVideo from '@/components/ui/LazyVideo'

export default function HeroImage({ image, video, mediaType = 'image', title, content, caption, layout = 'full', blockSpacing }: HeroImageProps) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Kiểm tra nếu là ảnh full width thì báo cho Navbar làm trong suốt
        if (layout === 'full') {
            window.dispatchEvent(new CustomEvent('set-nav-transparent', { detail: true }));
            return () => {
                window.dispatchEvent(new CustomEvent('set-nav-transparent', { detail: false }));
            };
        }
    }, [layout]);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Entry animation for the container
            gsap.fromTo(containerRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 85%",
                        once: true
                    }   
                }
            );

            // Scroll animation for text and overlay
            if (textRef.current && overlayRef.current) {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top top", // When top of container hits top of viewport
                        end: "+=10", // Tăng lên 300px để hiệu ứng kéo dài và chậm hơn nữa
                        scrub: 1, // Thêm độ trễ 1 giây (smooth catch-up) để không bị giật cụt khi cuộn nhanh
                    }
                });

                tl.to(textRef.current, {
                    y: -20, // Slide up tỷ lệ thuận với 150px
                    opacity: 0, // Fade out
                    ease: "none"
                }, 0);

                tl.to(overlayRef.current, {
                    opacity: 0, // Fade out black layer to reveal original image
                    ease: "none"
                }, 0);

                if (layout === 'full' && sectionRef.current) {
                    tl.to(sectionRef.current, {
                        paddingLeft: "20px",
                        paddingRight: "20px",
                        paddingTop: "20px",
                        ease: "none"
                    }, 0);
                    
                    tl.to(containerRef.current, {
                        borderRadius: "20px",
                        ease: "none"
                    }, 0);
                }
            }
        }, containerRef);
        return () => ctx.revert();
    }, []);

    if (mediaType === 'image' && !image) return null;
    if (mediaType === 'video' && !video) return null;

    return (
        <section 
            ref={sectionRef}
            className={`mb-8 ${layout === 'half' ? 'w-full px-2.5' : 'w-full -mt-[75px] md:-mt-[140px]'}`}
        >
            <div
                ref={containerRef}
                className={`relative ${layout === 'half' 
                    ? 'aspect-video' 
                    : 'h-svh'} w-full overflow-hidden flex items-end`}
            >
                {mediaType === 'image' && image && (
                    <Image
                        src={image}
                        alt={caption || (isVi ? 'Ảnh đại diện' : 'Hero Image')}
                        fill
                        priority
                        className={`object-cover ${layout === 'half' ? 'rounded-xl' : ''}`}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
                    />
                )}
                {mediaType === 'video' && video && (
                    <LazyVideo
                        src={video}
                        poster={image}
                        loop
                        muted
                        playsInline
                        className={`absolute inset-0 w-full h-full object-cover ${layout === 'half' ? 'rounded-xl' : ''}`}
                    />
                )}
                
                {/* Black Overlay */}
                <div 
                    ref={overlayRef}
                    className={`absolute inset-0 bg-black/40 pointer-events-none ${layout === 'half' ? 'rounded-xl' : ''}`} 
                />

                {/* Text Content */}
                {(title || content) && (
                    <div 
                        ref={textRef}
                        className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pb-12 md:pb-24 flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-12 pointer-events-none"
                    >
                        {title && (
                            <h2 className="text-[51px] md:text-[72px] lg:text-[102px] font-black font-noto-sans text-white md:w-1/2 lg:w-6/12 leading-[1.05] tracking-tighter drop-shadow-sm md:pb-8 lg:pb-12">
                                {title}
                            </h2>
                        )}
                        {content && (
                            <div className="md:w-1/2 lg:w-5/12 flex md:justify-start">
                                <p className="text-[16px] md:text-[20px] text-gray-100 font-noto-sans max-w-[500px] whitespace-pre-wrap leading-relaxed drop-shadow-sm">
                                    {content}
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}
