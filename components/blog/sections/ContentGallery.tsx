'use client';

import { PortableText } from '@portabletext/react'
import { urlFor } from '@/sanity/lib/image'
import Image from 'next/image'
import { useTranslations } from 'next-intl';
import GallerySlider from './GallerySlider'
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

interface ContentGalleryProps {
    title: string
    content: any[]
    reverse: boolean
    galleryGroups: any[]
    enableAnimation?: boolean;
    blockSpacing?: string;
}

export default function ContentGallery({ title, content, reverse, galleryGroups, enableAnimation = true, blockSpacing }: ContentGalleryProps) {
    const t = useTranslations('Common');
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!enableAnimation || !textRef.current) return;
        
        let ctx = gsap.context(() => {
            gsap.fromTo(textRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: textRef.current,
                        start: "top 85%",
                        once: true
                    }
                }
            );
        }, textRef);
        return () => ctx.revert();
    }, [enableAnimation]);

    if (!content && (!galleryGroups || galleryGroups.length === 0)) return null

    return (
        <section className="my-5 md:my-16 w-full">
            <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                <div className={`flex flex-col md:flex-row gap-12 lg:gap-24 ${reverse ? 'md:flex-row-reverse' : ''}`}>
                    {/* Sticky Content Column */}
                    <div ref={textRef} className="w-full md:w-5/12 shrink-0 relative">
                        <div className="sticky top-24 md:top-32">
                            {title && (
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-900 tracking-tight">
                                    {title}
                                </h2>
                            )}
                            {content && (
                                <div className="prose prose-lg text-gray-600">
                                    <PortableText value={content} />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Scrolling Gallery Column */}
                    <div 
                        className={`w-full flex flex-col gap-5 shrink-0 
                            md:w-[calc(50vw+8.333%-68px)] 
                            lg:w-[calc(50vw+8.333%-116px)]
                            2xl:w-auto 2xl:flex-1
                            ${!reverse ? 'md:mr-[calc(50%-50vw+20px)] 2xl:mr-0' : 'md:ml-[calc(50%-50vw+20px)] 2xl:ml-0'}
                        `}
                    >
                        {galleryGroups && galleryGroups.map((group: any, idx: number) => {
                            const { _type } = group

                            // Render Full Layout
                            if (_type === 'galleryFull') {
                                const { mediaType, image, video, videoUrl } = group
                                if (mediaType === 'video' && (videoUrl || video)) {
                                    return (
                                        <div key={idx} className="flex flex-col gap-3">
                                            <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-gray-100">
                                                <video 
                                                    src={videoUrl}
                                                    autoPlay loop muted playsInline
                                                    className="object-cover w-full h-full absolute inset-0"
                                                />
                                            </div>
                                            {video?.caption && (
                                                <p className="text-sm text-gray-500 font-medium">
                                                    {video.captionUrl ? (
                                                        <>
                                                            {video.caption} ({t('credit')}: <a href={video.captionUrl} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-button transition-colors break-all">{video.captionUrl}</a>)
                                                        </>
                                                    ) : (
                                                        video.caption
                                                    )}
                                                </p>
                                            )}
                                        </div>
                                    )
                                }

                                if (!image) return null
                                return (
                                    <div key={idx} className="flex flex-col gap-3">
                                        <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-gray-100">
                                            <Image 
                                                src={urlFor(image).url()} 
                                                alt={image.caption || 'Gallery Image'}
                                                fill 
                                                className="object-cover"
                                            />
                                        </div>
                                        {image.caption && (
                                            <p className="text-sm text-gray-500 font-medium">
                                                {image.captionUrl ? (
                                                    <>
                                                        {image.caption} ({t('credit')}: <a href={image.captionUrl} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-button transition-colors break-all">{image.captionUrl}</a>)
                                                    </>
                                                ) : (
                                                    image.caption
                                                )}
                                            </p>
                                        )}
                                    </div>
                                )
                            }

                            // Render Half Layout
                            if (_type === 'galleryHalf') {
                                const { mediaType1, image1, video1, videoUrl1, mediaType2, image2, video2, videoUrl2 } = group
                                if (!image1 && !video1 && !image2 && !video2) return null
                                
                                const item1 = mediaType1 === 'video' ? { type: 'video', data: video1, url: videoUrl1 } : { type: 'image', data: image1 };
                                const item2 = mediaType2 === 'video' ? { type: 'video', data: video2, url: videoUrl2 } : { type: 'image', data: image2 };

                                return (
                                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        {[item1, item2].map((item, i: number) => {
                                            if (!item.data) return null;
                                            return (
                                                <div key={i} className="flex flex-col gap-3">
                                                    <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-gray-100">
                                                        {item.type === 'video' ? (
                                                            <video 
                                                                src={item.url}
                                                                autoPlay loop muted playsInline
                                                                className="object-cover w-full h-full absolute inset-0"
                                                            />
                                                        ) : (
                                                            <Image 
                                                                src={urlFor(item.data).url()} 
                                                                alt={item.data.caption || 'Gallery Image'}
                                                                fill 
                                                                className="object-cover"
                                                            />
                                                        )}
                                                    </div>
                                                    {item.data.caption && (
                                                        <p className="text-sm text-gray-500 font-medium">
                                                            {item.data.captionUrl ? (
                                                                <>
                                                                    {item.data.caption} ({t('credit')}: <a href={item.data.captionUrl} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-button transition-colors break-all">{item.data.captionUrl}</a>)
                                                                </>
                                                            ) : (
                                                                item.data.caption
                                                            )}
                                                        </p>
                                                    )}
                                                </div>
                                            )
                                        })}
                                    </div>
                                )
                            }

                            // Render Slider Layout
                            if (_type === 'gallerySlider') {
                                const { images } = group
                                if (!images || images.length === 0) return null
                                return <GallerySlider key={idx} images={images} />
                            }

                            return null
                        })}
                    </div>
                </div>
            </div>
            <style>{`
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </section>
    )
}
