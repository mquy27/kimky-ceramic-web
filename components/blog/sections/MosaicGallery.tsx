'use client';

import { getSpacingClass } from "./spacing";
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}
import { useLocale, useTranslations } from 'next-intl';
import LazyVideo from '@/components/ui/LazyVideo'

export type MediaItem = string | { url: string; _type?: string; caption?: string; captionUrl?: string; };

interface MosaicGalleryProps {
    images?: MediaItem[];
    layoutType?: 'left-big' | 'right-big' | 'scattered';
    singleLayout?: 'full' | 'center' | 'left' | 'right';
    blockSpacing?: string;
}

const MediaComponent = ({ item, fill = true, className = '', sizes }: { item: MediaItem, fill?: boolean, className?: string, sizes?: string }) => {
    const locale = useLocale();
    const isVi = locale === 'vi';
    const url = typeof item === 'string' ? item : item.url;
    const isVideo = typeof item === 'object' && item._type === 'videoItem' || url.match(/\.(mp4|webm|ogg)$/i);
    const caption = typeof item === 'object' ? item.caption : undefined;

    if (isVideo) {
        return (
            <LazyVideo
                src={url}
                loop
                muted
                playsInline
                className={`object-cover ${fill ? 'w-full h-full absolute inset-0' : 'w-full h-auto'} ${className}`}
            />
        );
    }

    return (
        <Image
            src={url}
            alt={caption || (isVi ? "Hình ảnh bộ sưu tập" : "Gallery Media")}
            fill={fill}
            className={`object-cover ${className}`}
            sizes={sizes}
        />
    );
};

const MosaicItem = ({ item, containerClassName, imageContainerClassName, sizes, delay = 0 }: { item: MediaItem, containerClassName: string, imageContainerClassName: string, sizes?: string, delay?: number }) => {
    const t = useTranslations('Common');
    const caption = typeof item === 'object' ? item.caption : undefined;
    const captionUrl = typeof item === 'object' ? item.captionUrl : undefined;
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            if (ref.current) {
                gsap.fromTo(ref.current,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        delay: delay,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: ref.current,
                            start: "top 85%",
                            once: true
                        }
                    }
                );
            }
        });
        return () => ctx.revert();
    }, [delay]);

    return (
        <div
            ref={ref}
            className={`flex flex-col gap-3 md:gap-4 opacity-0 translate-y-[30px] ${containerClassName}`}
        >
            <div className={imageContainerClassName}>
                <MediaComponent item={item} sizes={sizes} />
            </div>
            {caption && (
                <div className="text-gray-800 text-sm md:text-base leading-relaxed whitespace-pre-line mt-1">
                    {captionUrl ? (
                        <>
                            {caption} ({t('credit')}: <a href={captionUrl} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-button transition-colors break-all">{captionUrl}</a>)
                        </>
                    ) : (
                        caption
                    )}
                </div>
            )}
        </div>
    );
};

export default function MosaicGallery({ images, layoutType = 'left-big', singleLayout = 'center', blockSpacing }: MosaicGalleryProps) {
    if (!images || images.length === 0) return null;

    // Use only first 3 items maximum
    const displayImages = images.slice(0, 3);
    const count = displayImages.length;

    // Setup classes for 1 item
    let singleWrapperClasses = "flex w-full";
    let singleContainerClasses = "w-full";
    let singleImageContainerClasses = "relative w-full h-[400px] md:h-[600px] group overflow-hidden rounded-2xl shrink-0";

    if (singleLayout === 'center') {
        singleWrapperClasses = "flex w-full justify-center";
        singleContainerClasses = "w-full md:w-1/2";
    } else if (singleLayout === 'left') {
        singleWrapperClasses = "flex w-full justify-start";
        singleContainerClasses = "w-full md:w-1/2";
    } else if (singleLayout === 'right') {
        singleWrapperClasses = "flex w-full justify-end";
        singleContainerClasses = "w-full md:w-1/2";
    } else {
        // full
        singleWrapperClasses = "flex w-full";
        singleContainerClasses = "w-full";
        singleImageContainerClasses = "relative w-full h-[400px] md:h-[800px] group overflow-hidden rounded-2xl shrink-0";
    }

    return (
        <div className={`container mx-auto px-2.5 max-w-6xl ${getSpacingClass(blockSpacing)}`}>
            {count === 1 && (
                <div className={singleWrapperClasses}>
                    <MosaicItem
                        item={displayImages[0]}
                        containerClassName={singleContainerClasses}
                        imageContainerClassName={singleImageContainerClasses}
                        sizes="(max-width: 768px) 100vw, 100vw"
                    />
                </div>
            )}

            {count === 2 && (
                <div className="flex flex-col md:flex-row gap-6 md:gap-4 h-auto">
                    <MosaicItem
                        item={displayImages[0]}
                        containerClassName="w-full md:w-1/2 h-auto"
                        imageContainerClassName="relative w-full h-[300px] md:h-[600px] group overflow-hidden rounded-2xl shrink-0"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <MosaicItem
                        item={displayImages[1]}
                        containerClassName="w-full md:w-1/2 h-auto"
                        imageContainerClassName="relative w-full h-[300px] md:h-[600px] group overflow-hidden rounded-2xl shrink-0"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        delay={0.1}
                    />
                </div>
            )}

            {count === 3 && (
                layoutType === 'scattered' ? (
                    <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-12 gap-8 md:gap-4 h-auto md:h-[800px]">
                        {/* Image 1 - Top Leftish */}
                        <MosaicItem
                            item={displayImages[0]}
                            containerClassName="md:col-start-1 md:col-end-6 md:row-start-1 md:row-end-7 md:translate-y-8 min-h-0"
                            imageContainerClassName="relative h-[300px] md:h-auto w-full md:flex-1 group overflow-hidden rounded-2xl shrink-0 md:shrink"
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />

                        {/* Image 2 - Bottom Leftish */}
                        <MosaicItem
                            item={displayImages[1]}
                            containerClassName="md:col-start-2 md:col-end-7 md:row-start-8 md:row-end-13 md:-translate-y-8 min-h-0"
                            imageContainerClassName="relative h-[300px] md:h-auto w-full md:flex-1 group overflow-hidden rounded-2xl shrink-0 md:shrink"
                            sizes="(max-width: 768px) 100vw, 33vw"
                            delay={0.1}
                        />

                        {/* Image 3 - Right Big */}
                        <MosaicItem
                            item={displayImages[2]}
                            containerClassName="md:col-start-8 md:col-end-13 md:row-start-2 md:row-end-12 min-h-0"
                            imageContainerClassName="relative h-[300px] md:h-auto w-full md:flex-1 group overflow-hidden rounded-2xl shrink-0 md:shrink"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            delay={0.2}
                        />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-4 h-auto md:h-[800px]">
                        {layoutType === 'left-big' ? (
                            <>
                                <MosaicItem
                                    item={displayImages[0]}
                                    containerClassName="h-auto md:h-full min-h-0"
                                    imageContainerClassName="relative h-[300px] md:h-auto md:flex-1 w-full group overflow-hidden rounded-2xl shrink-0 md:shrink"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                                <div className="flex flex-col gap-8 md:gap-4 h-full min-h-0">
                                    <MosaicItem
                                        item={displayImages[1]}
                                        containerClassName="h-auto md:flex-1 min-h-0"
                                        imageContainerClassName="relative h-[200px] md:h-auto md:flex-1 w-full group overflow-hidden rounded-2xl shrink-0 md:shrink"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        delay={0.1}
                                    />
                                    <MosaicItem
                                        item={displayImages[2]}
                                        containerClassName="h-auto md:flex-1 min-h-0"
                                        imageContainerClassName="relative h-[200px] md:h-auto md:flex-1 w-full group overflow-hidden rounded-2xl shrink-0 md:shrink"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        delay={0.2}
                                    />
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="flex flex-col gap-8 md:gap-4 h-full min-h-0 order-2 md:order-1">
                                    <MosaicItem
                                        item={displayImages[1]}
                                        containerClassName="h-auto md:flex-1 min-h-0"
                                        imageContainerClassName="relative h-[200px] md:h-auto md:flex-1 w-full group overflow-hidden rounded-2xl shrink-0 md:shrink"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        delay={0.1}
                                    />
                                    <MosaicItem
                                        item={displayImages[2]}
                                        containerClassName="h-auto md:flex-1 min-h-0"
                                        imageContainerClassName="relative h-[200px] md:h-auto md:flex-1 w-full group overflow-hidden rounded-2xl shrink-0 md:shrink"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        delay={0.2}
                                    />
                                </div>
                                <MosaicItem
                                    item={displayImages[0]}
                                    containerClassName="h-auto md:h-full min-h-0 order-1 md:order-2"
                                    imageContainerClassName="relative h-[300px] md:h-auto md:flex-1 w-full group overflow-hidden rounded-2xl shrink-0 md:shrink"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </>
                        )}
                    </div>
                )
            )}
        </div>
    )
}
