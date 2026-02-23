'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

interface MosaicGalleryProps {
    images: string[];
    layoutType: 'left-big' | 'right-big' | 'scattered';
}

export default function MosaicGallery({ images, layoutType }: MosaicGalleryProps) {
    if (!images || images.length < 3) return null;

    // Use only first 3 images
    const displayImages = images.slice(0, 3);

    return (
        <div className="container mx-auto px-2.5 mt-5 md:mt-16 max-w-6xl">
            {layoutType === 'scattered' ? (
                <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-12 gap-4 h-auto md:h-[800px]">
                    {/* Image 1 - Top Leftish */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="relative h-[300px] md:h-full w-full md:col-start-1 md:col-end-6 md:row-start-1 md:row-end-6 group overflow-hidden rounded-2xl md:translate-y-8"
                    >
                        <Image
                            src={displayImages[0]}
                            alt="Gallery 1"
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                    </motion.div>

                    {/* Image 2 - Bottom Leftish */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                        className="relative h-[300px] md:h-full w-full md:col-start-2 md:col-end-7 md:row-start-7 md:row-end-13 group overflow-hidden rounded-2xl md:-translate-y-8"
                    >
                        <Image
                            src={displayImages[1]}
                            alt="Gallery 2"
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                    </motion.div>

                    {/* Image 3 - Right Big */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                        className="relative h-[300px] md:h-full w-full md:col-start-8 md:col-end-13 md:row-start-2 md:row-end-12 group overflow-hidden rounded-2xl shadow-xl z-10"
                    >
                        <Image
                            src={displayImages[2]}
                            alt="Gallery 3"
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </motion.div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-auto md:h-[800px]">
                    {layoutType === 'left-big' ? (
                        <>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                className="relative h-[300px] md:h-full w-full group overflow-hidden rounded-2xl"
                            >
                                <Image
                                    src={displayImages[0]}
                                    alt="Gallery 1"
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </motion.div>
                            <div className="flex flex-col gap-4 h-full">
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                                    className="relative h-[200px] md:h-1/2 w-full group overflow-hidden rounded-2xl"
                                >
                                    <Image
                                        src={displayImages[1]}
                                        alt="Gallery 2"
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                                    className="relative h-[200px] md:h-1/2 w-full group overflow-hidden rounded-2xl"
                                >
                                    <Image
                                        src={displayImages[2]}
                                        alt="Gallery 3"
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                </motion.div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="flex flex-col gap-4 h-full order-2 md:order-1">
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                                    className="relative h-[200px] md:h-1/2 w-full group overflow-hidden rounded-2xl"
                                >
                                    <Image
                                        src={displayImages[1]}
                                        alt="Gallery 2"
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                                    className="relative h-[200px] md:h-1/2 w-full group overflow-hidden rounded-2xl"
                                >
                                    <Image
                                        src={displayImages[2]}
                                        alt="Gallery 3"
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                </motion.div>
                            </div>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                className="relative h-[300px] md:h-full w-full order-1 md:order-2 group overflow-hidden rounded-2xl"
                            >
                                <Image
                                    src={displayImages[0]}
                                    alt="Gallery 1"
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </motion.div>
                        </>
                    )}
                </div>
            )}
        </div>
    )
}
