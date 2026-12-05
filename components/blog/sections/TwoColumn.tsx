'use client';

import { getSpacingClass } from "./spacing";
import Image from 'next/image';
import { PortableText, PortableTextComponents } from '@portabletext/react';
import CTAButton from './CTAButton';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, Star, Check } from 'lucide-react';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}
import { useLocale } from 'next-intl';
import LazyVideo from '@/components/ui/LazyVideo'

interface TwoColumnProps {
    title?: string;
    content: any[];
    image: string;
    video?: string;
    mediaType?: 'image' | 'video';
    reverse?: boolean;
    hasCta?: boolean;
    ctaText?: string;
    ctaUrl?: string;
    ctaStyle?: 'arrowLine' | 'button' | 'underline';
    imageSize?: 'standard' | 'tall' | 'square';
    titleSize?: 'normal' | 'large' | 'huge';
    icon?: 'none' | 'arrow-down' | 'arrow-right' | 'star' | 'check';
    backgroundColor?: any;
    textColor?: any;
    enableAnimation?: boolean;
    isCardLayout?: boolean;
    blockSpacing?: string;
}

const IconMap = {
    'arrow-down': ArrowDown,
    'arrow-right': ArrowRight,
    'star': Star,
    'check': Check,
};

const components: PortableTextComponents = {
    block: {
        normal: ({ children }) => <p className="mb-4">{children}</p>,
        h2: ({ children }) => <h2 className="text-3xl font-bold mt-8 mb-4 text-gray-900">{children}</h2>,
        h3: ({ children }) => <h3 className="text-2xl font-bold mt-6 mb-3 text-gray-900">{children}</h3>,
        h4: ({ children }) => <h4 className="text-xl font-bold mt-4 mb-2 text-gray-900">{children}</h4>,
        blockquote: ({ children }) => <blockquote className="border-l-4 border-gray-300 pl-4 italic my-4 text-gray-600">{children}</blockquote>,
    },
    marks: {
        textColor: ({ children, value }) => {
            return <span style={{ color: value?.color?.hex }}>{children}</span>;
        }
    }
};

export default function TwoColumn({ title, content, image, video, mediaType = 'image', reverse, hasCta, ctaText, ctaUrl, ctaStyle, imageSize = 'standard', titleSize = 'normal', icon = 'none', backgroundColor, textColor, enableAnimation = true, isCardLayout = false, blockSpacing }: TwoColumnProps) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    const imageRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            if (imageRef.current) {
                gsap.fromTo(imageRef.current,
                    { opacity: 0, scale: 0.95 },
                    {
                        opacity: 1,
                        scale: 1,
                        duration: 1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: imageRef.current,
                            start: "top 85%",
                            once: true
                        }
                    }
                );
            }
            if (enableAnimation && textRef.current) {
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
            }
        });
        return () => ctx.revert();
    }, []);

    const bgColor = backgroundColor?.hex;
    const txtColor = textColor?.hex;
    const computedTxtColor = txtColor;

    const containerStyle = !isCardLayout && bgColor ? { backgroundColor: bgColor } : {};
    const textStyle = !isCardLayout && txtColor ? { color: txtColor } : {};

    return (
        <section className={`${isCardLayout ? 'w-full px-2.5 md:px-5 lg:px-6 mb-16 ' + getSpacingClass(blockSpacing) : (bgColor ? getSpacingClass(blockSpacing, true) : getSpacingClass(blockSpacing))}`} style={containerStyle}>
            <div className={`mx-auto ${isCardLayout ? 'max-w-[1440px]' : 'container max-w-7xl'}`}>
                <div className={`flex flex-col md:flex-row ${
                    isCardLayout 
                        ? `items-stretch gap-0 overflow-hidden rounded-lg md:rounded-xl ${reverse ? 'flex-col-reverse md:flex-row-reverse' : ''}` 
                        : `p-2.5 gap-6 lg:gap-16 items-center ${reverse ? 'flex-col-reverse md:flex-row-reverse' : ''}`
                }`}>

                    {/* Text Content */}
                    <div 
                        ref={textRef} 
                        className={`w-full md:w-1/2 flex flex-col ${
                            isCardLayout 
                                ? 'justify-center p-8 md:p-12 lg:p-16 xl:p-24' 
                                : (titleSize === 'huge' ? 'gap-6' : '')
                        }`} 
                        style={isCardLayout ? { backgroundColor: bgColor || 'transparent', color: computedTxtColor } : textStyle}
                    >
                    {title && (
                        <h2 className={`${
                            titleSize === 'huge' ? 'text-5xl md:text-7xl tracking-tight leading-tight' : 
                            titleSize === 'large' ? 'text-4xl md:text-5xl tracking-tight' : 
                            'text-2xl md:text-3xl'
                        } font-bold mb-4 lg:mb-6 ${computedTxtColor ? '' : 'text-gray-900'}`} style={computedTxtColor ? { color: computedTxtColor } : {}}>
                            {title}
                        </h2>
                    )}
                    <div className={`${computedTxtColor ? '' : 'text-gray-700'} text-lg leading-relaxed prose prose-lg ${computedTxtColor ? 'prose-headings:text-current prose-p:text-current prose-strong:text-current prose-a:text-current prose-li:text-current' : ''}`} style={computedTxtColor ? { color: computedTxtColor } : {}}>
                        <PortableText value={content} components={components} />
                    </div>
                    {hasCta && ctaText && ctaUrl && <CTAButton ctaText={ctaText} ctaUrl={ctaUrl} ctaStyle={ctaStyle} textColor={computedTxtColor} />}
                    
                    {/* Render Icon if selected */}
                    {icon && icon !== 'none' && IconMap[icon as keyof typeof IconMap] && (
                        <div className="mt-8">
                            {(() => {
                                const SelectedIcon = IconMap[icon as keyof typeof IconMap];
                                return <SelectedIcon className={`w-16 h-16 md:w-24 md:h-24 ${computedTxtColor ? '' : 'text-gray-900'} animate-in fade-in zoom-in duration-500 delay-200`} style={computedTxtColor ? { color: computedTxtColor } : {}} strokeWidth={1} />;
                            })()}
                        </div>
                    )}
                </div>

                {/* Image / Video */}
                <div className={`w-full md:w-1/2 flex flex-col ${!image && !video ? 'hidden md:block' : ''}`}>
                    {(image || video) && (
                        <div
                            ref={imageRef}
                            className={`relative w-full flex-1 ${
                                isCardLayout 
                                    ? (imageSize === 'tall' ? 'aspect-[3/4]' :
                                       imageSize === 'square' ? 'aspect-square' :
                                       'aspect-[4/3]')
                                    : `rounded-2xl overflow-hidden bg-gray-100 ${
                                        imageSize === 'tall' ? 'aspect-[3/4] md:h-[800px] lg:h-[900px]' :
                                        imageSize === 'square' ? 'aspect-square h-fit' :
                                        'aspect-[4/3] md:aspect-[5/4] h-fit md:h-[680px]'
                                    }`
                            }`}
                        >
                            {mediaType !== 'video' && image && (
                                <Image
                                    src={image}
                                    alt={title || (isVi ? 'Hình ảnh minh họa' : 'Two Column Image')}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            )}
                            {mediaType === 'video' && video && (
                                <LazyVideo
                                    src={video}
                                    poster={image}
                                    loop
                                    muted
                                    playsInline
                                    className="object-cover w-full h-full"
                                />
                            )}
                        </div>
                    )}
                </div>
            </div>
            </div>
        </section>
    )
}
