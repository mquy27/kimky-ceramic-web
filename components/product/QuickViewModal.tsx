"use client"
import Image from "next/image"
import Link from "next/link"
import { X, ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"
import { PortableText } from "next-sanity"
import { useLocale } from "next-intl"
import LazyVideo from '@/components/ui/LazyVideo'


interface QuickViewModalProps {
    product: any;
    onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    const [activeImage, setActiveImage] = useState(product?.imageUrl);

    const isVideo = (url: string) => url ? /\.(mp4|webm|ogg|mov)$/i.test(url) : false;

    useEffect(() => {
        if (product) setActiveImage(product.imageUrl);
    }, [product]);

    if (!product) return null;

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        }
    }, []);
    return (
        <div
            className="fixed font-noto-sans inset-0 z-50 flex items-center justify-center p-4 bg-black/70 animate-in fade-in"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
        >
            {/* modal content */}
            <article className="relative bg-primary w-full max-w-4xl h-[60vh] max-h-[65vh] overflow-y-auto rounded-md shadow-md animate-in zoom-in-95 duration-200 flex flex-col md:flex-row" onClick={(e) => e.stopPropagation()}>
                {/* close button */}
                <button onClick={onClose} aria-label={isVi ? "Đóng cửa sổ" : "Close modal"} className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-gray-200 transition-colors cursor-pointer">
                    <X className="w-5 h-5 text-gray-500 hover:text-red-500 transition-colors" aria-hidden="true" />
                </button>
                {/* left column: Picture and thumbnails */}
                <div className="w-full md:w-1/2 flex flex-col bg-gray-100 overflow-hidden shrink-0">
                    <figure className="relative w-full flex-1 aspect-square md:aspect-auto m-0">
                        {activeImage && (
                            isVideo(activeImage) ? (
                                <LazyVideo
                                    src={activeImage}
                                    className="w-full h-full object-cover"
                                    muted
                                    loop
                                    playsInline
                                />
                            ) : (
                                <Image
                                    src={activeImage}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 450px"
                                    quality={90}
                                />
                            )
                        )}
                    </figure>
                    
                    {product.images && product.images.length > 1 && (
                        <div className="flex flex-row gap-2.5 p-4 bg-primary shrink-0 items-center justify-center border-t border-gray-100">
                            {product.images.slice(0, 4).map((img, i) => (
                                <div 
                                    key={i}
                                    onMouseEnter={() => setActiveImage(img)}
                                    className={`relative w-14 h-14 shrink-0 rounded-lg overflow-hidden border-2 transition-colors duration-200 cursor-pointer ${activeImage === img ? 'border-gray-800' : 'border-transparent'}`}
                                >
                                    {isVideo(img) ? (
                                        <video src={img} className="w-full h-full object-cover" muted playsInline />
                                    ) : (
                                        <Image src={img} alt={`${product.name} ${i}`} fill className="object-cover" sizes="56px" />
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                {/* right column: Information */}
                <div className="w-full p-4 md:w-1/2 md:p-8 flex flex-col">
                    <header>
                        <span className="text-amber-500 text-xs md:text-sm font-bold rounded-full uppercase tracking-wider">{product.category}</span>
                        <h2 id="modal-title" className="text-xl md:text-3xl font-bold text-button mt-2">{product.name}</h2>
                    </header>

                    <div className="mt-4 space-y-2 text-sm text-secondary grow">
                        {product.description_product ? (
                            <PortableText value={product.description_product} />
                        ) : (
                            <p className="italic text-gray-400">{isVi ? "Đang cập nhật mô tả..." : "Updating description..."}</p>
                        )}
                    </div>
                    {/* footer modal: button view detail */}
                    <footer className="mt-4 flex justify-end">
                        <Link href={`/product/${product.categorySlug}/${product.slug}`}>
                            <button className="group flex items-center gap-1 text-button cursor-pointer">
                                <span>{isVi ? "Xem chi tiết" : "View details"}</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                            </button>
                        </Link>
                    </footer>
                </div>
            </article>
        </div>
    )
}