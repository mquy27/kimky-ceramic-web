'use client';
import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { JsonLd } from "@/components/seo/JsonLd";

interface FaqItem {
    _key: string;
    question: string;
    answer: string;
}

interface FaqBlockProps {
    title: string;
    description?: string;
    faqs: FaqItem[];
    blockSpacing?: string;
}

import { getSpacingClass } from "./spacing";

export default function FaqBlock({ title, description, faqs, blockSpacing }: FaqBlockProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    if (!faqs || faqs.length === 0) return null;

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    useEffect(() => {
        contentRefs.current.forEach((el, index) => {
            if (!el) return;
            if (openIndex === index) {
                gsap.to(el, {
                    height: 'auto',
                    opacity: 1,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            } else {
                gsap.to(el, {
                    height: 0,
                    opacity: 0,
                    duration: 0.3,
                    ease: 'power2.inOut'
                });
            }
        });
    }, [openIndex]);

    // JSON-LD structured data for FAQPage
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer
            }
        }))
    };

    return (
        <section className={getSpacingClass(blockSpacing)}>
            <JsonLd data={jsonLd} />
            <div className="w-full px-5 md:px-8 lg:px-12">
                {(title || description) && (
                    <div className="mb-12">
                        {title && <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>}
                        {description && <p className="text-[14px] text-gray-600 whitespace-pre-wrap leading-relaxed">{description}</p>}
                    </div>
                )}

                <div className="flex flex-col border-t border-gray-200">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div key={faq._key || index} className="border-b border-gray-200">
                                <button
                                    onClick={() => toggleFaq(index)}
                                    className="w-full flex items-center justify-between py-6 text-left focus:outline-none group"
                                    aria-expanded={isOpen}
                                >
                                    <span className="text-[14px] font-bold text-gray-900 pr-8 group-hover:text-gray-600 transition-colors duration-300">{faq.question}</span>
                                    <ChevronDown 
                                        className={`w-5 h-5 text-gray-900 transition-transform duration-300 flex-shrink-0 group-hover:text-gray-600 ${isOpen ? 'rotate-180' : ''}`} 
                                    />
                                </button>
                                
                                <div
                                    ref={(el) => {
                                        contentRefs.current[index] = el;
                                    }}
                                    className="overflow-hidden h-0 opacity-0"
                                >
                                    <div className="pb-6 text-[14px] text-gray-600 whitespace-pre-wrap leading-relaxed">
                                        {faq.answer}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
