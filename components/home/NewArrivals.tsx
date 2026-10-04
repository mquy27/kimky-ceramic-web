
"use client"

import { Link } from "@/i18n/routing";
import Image from 'next/image'
import ProductCard from "../product/ProductCard";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale } from "next-intl";

export default function NewArrivals({ data }: { data: any }) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    if (!data) return null;

    const scrollLeft = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };

    return (
        <section className="mb-5 lg:mb-10 relative" aria-labelledby="new-arrivals-title">
            <div className="relative w-full h-auto overflow-hidden rounded-xl p-4 lg:p-8">
                <Image
                    src={data.patternUrl}
                    alt={data.heading || (isVi ? "Hình nền" : "Background pattern")}
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/50 z-0"></div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 relative z-10 w-full">
                    <div className="col-span-1 md:col-span-4 flex flex-col items-start justify-center p-4 lg:p-0">
                        <h2 id="new-arrivals-title" className="text-3xl lg:text-5xl text-white font-bold mb-4">{data.heading}</h2>
                        <p className="text-white text-base lg:text-lg opacity-90 max-w-sm">{data.subheading}</p>
                    </div>

                    <div className="col-span-1 md:col-span-8 w-full overflow-hidden h-auto relative flex flex-col">
                        <div
                            ref={scrollContainerRef}
                            className="flex flex-row items-stretch overflow-x-auto overflow-y-hidden gap-5 pb-6 pt-2 w-full snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                            role="list"
                            aria-label={isVi ? "Danh sách sản phẩm mới" : "New products list"}
                        >
                            {data.products?.map((product: any) => (
                                <div key={product._id} className="w-[200px] md:w-[250px] shrink-0 snap-start bg-white rounded-xl overflow-hidden [&_a>div:first-child]:rounded-none! [&_a>div:first-child]:mb-0! [&_figure]:rounded-none! [&_a>div:last-child]:p-4 [&_a>div:first-child>div]:px-4 [&_a>div:first-child>div]:pb-2 shadow-md" role="listitem">
                                    <ProductCard product={product} />
                                </div>
                            ))}
                        </div>

                        {/* Pagination Buttons */}
                        <div className="flex gap-3 justify-end md:pr-4">
                            <button
                                onClick={scrollLeft}
                                aria-label={isVi ? "Cuộn trái" : "Scroll left"}
                                className="w-10 h-10 md:w-12 md:h-12 bg-[#dfa442] hover:bg-[#c68f35] rounded-full flex items-center justify-center text-white transition-colors cursor-pointer"
                            >
                                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                            </button>
                            <button
                                onClick={scrollRight}
                                aria-label={isVi ? "Cuộn phải" : "Scroll right"}
                                className="w-10 h-10 md:w-12 md:h-12 bg-[#dfa442] hover:bg-[#c68f35] rounded-full flex items-center justify-center text-white transition-colors cursor-pointer"
                            >
                                <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}