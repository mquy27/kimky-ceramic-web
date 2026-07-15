'use client';

import Image from 'next/image';
import { PortableText, PortableTextComponents } from '@portabletext/react';
import CTAButton from './CTAButton';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}
import { useLocale } from 'next-intl';

interface TwoColumnProps {
    title?: string;
    content: any[];
    image: string;
    reverse?: boolean;
    hasCta?: boolean;
    ctaText?: string;
    ctaUrl?: string;
    ctaStyle?: 'arrowLine' | 'button' | 'underline';
}

const components: PortableTextComponents = {
    block: {
        normal: ({ children }) => <p className="mb-4">{children}</p>,
    },
};

export default function TwoColumn({ title, content, image, reverse, hasCta, ctaText, ctaUrl, ctaStyle }: TwoColumnProps) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    const imageRef = useRef<HTMLDivElement>(null);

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
        });
        return () => ctx.revert();
    }, []);

    return (
        <div className="container mx-auto mt-5 md:mt-16 max-w-7xl">
            <div className={`flex flex-col p-2.5 md:flex-row gap-6 lg:gap-16 items-center ${reverse ? 'flex-col-reverse md:flex-row-reverse' : ''}`}>

                {/* Text Content */}
                <div className="w-full md:w-1/2">
                    {title && <h2 className="text-2xl md:text-3xl font-bold my-4 text-gray-900">{title}</h2>}
                    <div className="text-gray-700 text-lg leading-relaxed">
                        <PortableText value={content} components={components} />
                    </div>
                    {hasCta && ctaText && ctaUrl && <CTAButton ctaText={ctaText} ctaUrl={ctaUrl} ctaStyle={ctaStyle} />}
                </div>

                {/* Image */}
                <div className={`w-full md:w-1/2 ${!image ? 'hidden md:block' : ''}`}>
                    {image && (
                        <div
                            ref={imageRef}
                            className="relative aspect-[4/3] md:aspect-[5/4] w-full h-fit md:h-[680px] rounded-2xl overflow-hidden"
                        >
                            <Image
                                src={image}
                                alt={title || (isVi ? 'Hình ảnh minh họa' : 'Two Column Image')}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
