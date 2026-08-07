'use client';

import { PortableText, PortableTextComponents } from '@portabletext/react'
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import CTAButton from './CTAButton'
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const myPortableTextComponents: PortableTextComponents = {
    block: {
        h1: ({ children }) => <h1 className="text-4xl md:text-5xl md:my-4 font-bold text-gray-900">{children}</h1>,
        h2: ({ children }) => <h2 className="text-3xl md:text-4xl md:my-4 font-semibold text-gray-800">{children}</h2>,
        h3: ({ children }) => <h3 className="text-2xl md:text-3xl md:my-4 font-semibold text-gray-800">{children}</h3>,
        h4: ({ children }) => <h4 className="text-xl md:text-2xl md:my-4 font-medium text-gray-800">{children}</h4>,
        normal: ({ children }) => <p className="leading-7 mb-4 text-gray-700 text-lg">{children}</p>,
        blockquote: ({ children }) => <blockquote className="border-l-4 pl-4 italic my-6 border-indigo-500 bg-gray-50 p-4 rounded-r-lg text-gray-700">{children}</blockquote>,
    },
    list: {
        bullet: ({ children }) => <ul className="list-disc ml-6 mb-4 space-y-2 text-gray-700 text-lg">{children}</ul>,
        number: ({ children }) => <ol className="list-decimal ml-6 mb-4 space-y-2 text-gray-700 text-lg">{children}</ol>,
    },
    marks: {
        strong: ({ children }) => <strong className="font-bold text-gray-900">{children}</strong>,
        em: ({ children }) => <em className="italic text-gray-800">{children}</em>,
        code: ({ children }) => <code className="bg-gray-100 rounded px-1 py-0.5 font-mono text-sm text-pink-600">{children}</code>,
        link: ({ value, children }) => {
            const target = (value?.href || '').startsWith('http') ? '_blank' : undefined
            return (
                <a href={value?.href} target={target} rel={target === '_blank' ? 'noindex nofollow' : undefined} className="text-indigo-600 hover:text-indigo-800 underline transition-colors">
                    {children}
                </a>
            )
        },
    }
}

interface TextBlockProps {
    content: any[];
    layout?: 'centered' | 'leftAligned' | 'minimal';
    width?: string;
    heading?: string;
    hasCta?: boolean;
    ctaText?: string;
    ctaUrl?: string;
    ctaStyle?: 'arrowLine' | 'button' | 'underline';
    enableAnimation?: boolean;
    blockSpacing?: string;
}

import { getSpacingClass } from './spacing';

export default function TextBlock({ content, layout = 'centered', width = 'max-w-6xl', heading, hasCta, ctaText, ctaUrl, ctaStyle, enableAnimation = true, blockSpacing }: TextBlockProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    const paddingClass = getSpacingClass(blockSpacing);

    useEffect(() => {
        if (!enableAnimation || !containerRef.current) return;
        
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
    }, [enableAnimation]);

    if (!content) return null;

    if (layout === 'leftAligned') {
        return (
            <div ref={containerRef} className={`flex flex-col md:flex-row gap-8 md:gap-16 mx-auto w-full px-4 ${width} ${paddingClass}`}>
                {heading && (
                    <div className="md:w-1/3 shrink-0">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 sticky top-24">{heading}</h1>
                    </div>
                )}
                <div className={`flex flex-col ${heading ? 'md:w-2/3' : 'w-full'}`}>
                    <PortableText value={content} components={myPortableTextComponents} />
                    {hasCta && ctaText && ctaUrl && <CTAButton ctaText={ctaText} ctaUrl={ctaUrl} ctaStyle={ctaStyle} />}
                </div>
            </div>
        )
    }

    if (layout === 'minimal') {
        return (
            <div ref={containerRef} className={`mx-auto w-full p-4 flex flex-col justify-start ${width} ${paddingClass}`}>
                <div className="text-left">
                    {heading && <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{heading}</h1>}
                    <div className="flex flex-col">
                        <PortableText value={content} components={myPortableTextComponents} />
                        {hasCta && ctaText && ctaUrl && <CTAButton ctaText={ctaText} ctaUrl={ctaUrl} ctaStyle={ctaStyle} />}
                    </div>
                </div>
            </div>
        )
    }

    // Default: centered
    return (
        <div ref={containerRef} className={`flex flex-col items-center text-center mx-auto w-full px-4 ${width} ${paddingClass}`}>
            {heading && <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 w-full text-center">{heading}</h1>}
            <div className="flex flex-col items-center text-center w-full">
                <PortableText value={content} components={myPortableTextComponents} />
                {hasCta && ctaText && ctaUrl && <CTAButton ctaText={ctaText} ctaUrl={ctaUrl} ctaStyle={ctaStyle} />}
            </div>
        </div>
    )
}
