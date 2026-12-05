'use client'

import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import { useTranslations } from 'next-intl';
import { ChevronLeft, ChevronRight } from 'lucide-react'
import LazyVideo from '@/components/ui/LazyVideo'

interface GallerySliderProps {
    images: any[]
}

export default function GallerySlider({ images }: GallerySliderProps) {
    const t = useTranslations('Common');
    const sliderRef = useRef<HTMLDivElement>(null)
    const [thumbWidth, setThumbWidth] = useState(100)
    const [thumbLeft, setThumbLeft] = useState(0)
    const [isAtStart, setIsAtStart] = useState(true)
    const [isAtEnd, setIsAtEnd] = useState(false)

    const handleScroll = () => {
        if (!sliderRef.current) return
        const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current
        const maxScroll = scrollWidth - clientWidth
        
        const widthPercent = (clientWidth / scrollWidth) * 100
        setThumbWidth(widthPercent)
        
        if (maxScroll <= 0) {
            setThumbLeft(0)
            setIsAtStart(true)
            setIsAtEnd(true)
            return
        }

        const progress = scrollLeft / maxScroll
        const leftPercent = progress * (100 - widthPercent)
        
        setThumbLeft(leftPercent)
        setIsAtStart(scrollLeft <= 0)
        setIsAtEnd(Math.ceil(scrollLeft) >= maxScroll - 1)
    }

    useEffect(() => {
        // Run once on mount to set initial state
        handleScroll()
        window.addEventListener('resize', handleScroll)
        return () => window.removeEventListener('resize', handleScroll)
    }, [images])

    const scrollNext = () => {
        if (!sliderRef.current) return
        const { clientWidth } = sliderRef.current
        // Scroll by roughly one item (50% of container width)
        sliderRef.current.scrollBy({ left: clientWidth * 0.5, behavior: 'smooth' })
    }

    const scrollPrev = () => {
        if (!sliderRef.current) return
        const { clientWidth } = sliderRef.current
        sliderRef.current.scrollBy({ left: -(clientWidth * 0.5), behavior: 'smooth' })
    }

    if (!images || images.length === 0) return null

    return (
        <div className="flex flex-col gap-6 relative w-full">
            <div 
                ref={sliderRef}
                onScroll={handleScroll}
                className="flex overflow-x-auto snap-x snap-mandatory gap-5 hide-scrollbar [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
                {images.map((img: any, i: number) => {
                    const isVideo = img._type === 'videoItem';
                    const videoUrl = img.videoUrl || '';

                    return (
                        <div key={i} className="snap-center shrink-0 w-full sm:w-[calc(50%-10px)] flex flex-col gap-3">
                            <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-gray-100 shadow-sm">
                                {isVideo ? (
                                    <LazyVideo 
                                        src={videoUrl} loop muted playsInline
                                        className="object-cover w-full h-full absolute inset-0"
                                    />
                                ) : (
                                    <Image 
                                        src={urlFor(img).url()} 
                                        alt={img.caption || 'Gallery Image'}
                                        fill 
                                        className="object-cover"
                                    />
                                )}
                            </div>
                            {img.caption && (
                                <p className="text-sm text-gray-500 font-medium">
                                    {img.captionUrl ? (
                                        <>
                                            {img.caption} ({t('credit')}: <a href={img.captionUrl} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-button transition-colors break-all">{img.captionUrl}</a>)
                                        </>
                                    ) : (
                                        img.caption
                                    )}
                                </p>
                            )}
                        </div>
                    )
                })}
            </div>

            {/* Controls (Progress Bar + Arrows) */}
            <div className="flex items-center justify-between gap-6 pt-2">
                {/* Scrollbar */}
                <div className="flex-1 h-[2px] bg-gray-200 relative overflow-hidden rounded-full">
                    <div 
                        className="absolute top-0 h-full bg-gray-900 rounded-full"
                        style={{ 
                            width: `${thumbWidth}%`,
                            left: `${thumbLeft}%`
                        }}
                    />
                </div>
                
                {/* Buttons */}
                <div className="flex items-center gap-3 shrink-0">
                    <button 
                        onClick={scrollPrev}
                        disabled={isAtStart}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                            isAtStart ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-900 text-white hover:bg-black'
                        }`}
                        aria-label="Previous image"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <button 
                        onClick={scrollNext}
                        disabled={isAtEnd}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                            isAtEnd ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-900 text-white hover:bg-black'
                        }`}
                        aria-label="Next image"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    )
}
