'use client';

import Image from 'next/image';
import { PortableText } from '@portabletext/react';
import { motion } from 'framer-motion';

interface TwoColumnProps {
    title?: string;
    content: any[];
    image: string;
    reverse?: boolean;
}

export default function TwoColumn({ title, content, image, reverse }: TwoColumnProps) {
    return (
        <div className="container mx-auto px-4 my-16 max-w-7xl">
            <div className={`flex flex-col md:flex-row gap-8 lg:gap-16 items-center ${reverse ? 'md:flex-row-reverse' : ''}`}>

                {/* Text Content */}
                <div className="w-full md:w-1/2">
                    {title && <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">{title}</h2>}
                    <div className="text-gray-700 text-lg leading-relaxed">
                        <PortableText value={content} />
                    </div>
                </div>

                {/* Image */}
                <div className="w-full md:w-1/2">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6 }}
                        className="relative aspect-[4/3] md:aspect-[5/4] w-full rounded-2xl overflow-hidden"
                    >
                        {image && (
                            <Image
                                src={image}
                                alt={title || 'Two Column Image'}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
