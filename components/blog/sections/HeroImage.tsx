'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

interface HeroImageProps {
    image: string;
    caption?: string;
    layout?: 'full' | 'half';
}

export default function HeroImage({ image, caption, layout = 'full' }: HeroImageProps) {
    if (!image) return null;

    return (
        <section className={`my-8 ${layout === 'half' ? 'container mx-auto px-4 max-w-4xl' : 'w-full'}`}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`relative ${layout === 'half' ? 'aspect-[16/9]' : 'aspect-[21/9] md:aspect-[3/1]'} w-full`}
            >
                <Image
                    src={image}
                    alt={caption || 'Hero Image'}
                    fill
                    className="object-cover lg:h-[900px] rounded-xl"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
                />
                <div className="absolute inset-0 bg-black/20 rounded-xl pointer-events-none" />
            </motion.div>
        </section>
    );
}
