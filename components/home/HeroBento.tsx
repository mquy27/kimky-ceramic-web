"use client"
import Image from "next/image";
import { Link } from '@/i18n/routing';
import { ArrowRight } from "lucide-react";
import { useLocale } from "next-intl";

export default function HeroBento({ data }: { data: any }) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    if (!data) return null;

    return (
        <section className="mb-5 lg:mb-10 font-noto-sans">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 h-auto md:h-[500px]">
                <div className="md:col-span-4 flex flex-col justify-center items-start h-full">
                    <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-blue-900 mb-6 font-lora leading-tight italic">
                        {data.heading}
                    </h2>
                    <p className="text-base lg:text-2xl text-gray-700 mb-8 max-w-md font-noto-sans">
                        {data.subheading}
                    </p>
                    {data.buttonText && (
                        <Link
                            href={data.buttonLink || "/blog"}
                            className="inline-flex group items-center justify-center gap-2 bg-blue-900 min-w-[200px] text-white rounded-full px-6 py-3 text-base lg:text-xl font-medium transition-colors"
                        >
                            {data.buttonText}
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                        </Link>
                    )}
                </div>

                {/* right col: product list */}
                <div className="md:col-span-8 h-[390px] md:h-[500px] overflow-hidden relative">
                    {data.topProducts && data.topProducts.length > 0 ? (
                        <nav 
                            className={`grid h-full gap-2 ${data.topProducts.length >= 2 ? 'grid-cols-2' : 'grid-cols-1'} ${data.topProducts.length >= 3 ? 'grid-rows-2' : 'grid-rows-1'}`}
                            aria-label={isVi ? "Các sản phẩm tiêu biểu" : "Featured products"}
                        >
                            {data.topProducts.slice(0, 4).map((product: any, index: number) => (
                                <Link
                                    key={product._id || index}
                                    href={`/product/${product.categorySlug}/${product.slug}`}
                                    className={`relative block group overflow-hidden rounded-xl ${data.topProducts.length === 3 && index === 0 ? 'col-span-2 row-span-1 md:col-span-1 md:row-span-2' : ''} w-full h-full`}
                                    aria-label={isVi ? `Xem chi tiết ${product.name}` : `View details: ${product.name}`}
                                >
                                    <Image
                                        src={product.imageUrl}
                                        alt={product.name || (isVi ? "Ảnh sản phẩm" : "Product image")}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        priority={index === 0}
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                                    <div className="absolute bottom-2 md:bottom-4 lg:bottom-6 left-2 md:left-4 lg:left-6 right-2 md:right-4 lg:right-6 z-10">
                                        <div className="px-4 py-2 rounded-xl flex items-center group">
                                            <ArrowRight className="w-0 h-8 group-hover:w-8 text-white shrink-0 transition-all duration-300 mr-2" />
                                            <span className="font-medium text-white truncate text-lg md:text-2xl">{product.name}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                            {data.rightImageCaption && (
                                <div className="absolute top-6 left-6 z-20 pointer-events-none">
                                    <span className="bg-white/90 backdrop-blur text-sm px-4 py-2 font-medium rounded-full text-gray-900 shadow-sm">
                                        {data.rightImageCaption}
                                    </span>
                                </div>
                            )}
                        </nav>
                    ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 rounded-2xl">
                            {isVi ? "Hiện chưa có sản phẩm" : "No products available"}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
