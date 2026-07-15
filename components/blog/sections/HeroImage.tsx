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
    caption?: string;
    layout?: 'full' | 'half';
}

export default function HeroImage({ image, video, mediaType = 'image', caption, layout = 'full' }: HeroImageProps) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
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
        }, containerRef);
        return () => ctx.revert();
    }, []);

    if (mediaType === 'image' && !image) return null;
    if (mediaType === 'video' && !video) return null;

    return (
        <section className={`mb-8 ${layout === 'half' ? 'w-full px-2.5' : 'w-full'}`}>
            <div
                ref={containerRef}
                className={`relative ${layout === 'half' 
                    ? 'aspect-video' 
                    : (mediaType === 'video' ? 'h-svh' : 'aspect-21/9 md:aspect-3/1')} w-full overflow-hidden`}
            >
                {mediaType === 'image' && image && (
                    <Image
                        src={image}
                        alt={caption || (isVi ? 'Ảnh đại diện' : 'Hero Image')}
                        fill
                        priority
                        className={`object-cover lg:h-[900px] ${layout === 'half' ? 'rounded-xl' : ''}`}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
                    />
                )}
                {mediaType === 'video' && video && (
                    <video
                        src={video}
                        poster={image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className={`w-full h-full object-cover ${layout === 'half' ? 'rounded-xl' : ''}`}
                    />
                )}
                <div className={`absolute inset-0 bg-black/20 pointer-events-none ${layout === 'half' ? 'rounded-xl' : ''}`} />
            </div>
        </section>
    );
}
