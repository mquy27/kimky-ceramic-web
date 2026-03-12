
"use client"
import Image from "next/image"
import Link from "next/link"
import { X, ArrowRight } from "lucide-react"
import { useEffect } from "react"
import { PortableText } from "next-sanity"
import { useLocale } from "next-intl"


interface QuickViewModalProps {
    product: any;
    onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
    const locale = useLocale();
    const isVi = locale === 'vi';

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
                {/* left column: Picture */}
                <figure className="w-full md:w-1/2 aspect-square md:aspect-auto relative bg-gray-100 m-0">
                    {product.imageUrl && (
                        <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 450px"
                            quality={90}
                        />
                    )}
                </figure>
                {/* right column: Information */}
                <div className="w-full p-4 md:w-1/2 md:p-8 flex flex-col">
                    <header>
                        <span className="text-amber-500 text-xs md:text-sm font-bold rounded-full uppercase tracking-wider">{product.category}</span>
                        <h2 id="modal-title" className="text-xl md:text-3xl font-bold text-button mt-2">{product.name}</h2>
                    </header>
                    {/* product specs */}
                    <div className="mt-4 space-y-2 text-sm text-secondary grow">
                        {product.specs ? (
                            <ul className="space-y-1">
                                {product.specs.dimensions && (
                                    <li className="flex items-start gap-2">
                                        <span className="font-semibold text-black min-w-[80px]">{isVi ? "Kích thước:" : "Dimensions:"}</span>
                                        <span>{product.specs.dimensions}</span>
                                    </li>
                                )}
                                {product.specs.material && (
                                    <li className="flex items-start gap-2">
                                        <span className="font-semibold text-black min-w-[80px]">{isVi ? "Chất liệu:" : "Material:"}</span>
                                        <span>{product.specs.material}</span>
                                    </li>
                                )}
                                {product.specs.collection && (
                                    <li className="flex items-start gap-2">
                                        <span className="font-semibold text-black min-w-[80px]">{isVi ? "Bộ sưu tập:" : "Collection:"}</span>
                                        <span>{product.specs.collection}</span>
                                    </li>
                                )}
                            </ul>
                        ) : (
                            <p className="italic text-gray-400">{isVi ? "Đang cập nhật thông số..." : "Updating specifications..."}</p>
                        )}
                    </div>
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