
"use client"
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { useEffect, useState } from "react";
import { client } from "@/sanity/lib/client";
import { ALL_CATEGORIES_QUERY } from "@/sanity/lib/queries";
import { useLocale } from "next-intl";

interface CategoryListProps {
    activeSlug?: string;
    locale?: string;
}

export default function CategoryList({ activeSlug }: CategoryListProps) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    const [categories, setCategories] = useState<any[]>([]);

    useEffect(() => {
        const fetchCategories = async () => {
            const data = await client.fetch(ALL_CATEGORIES_QUERY, { locale });
            setCategories(data);
        };
        fetchCategories();
    }, [locale]);

    const title = isVi ? "Xem theo danh mục" : "Shop by Category";
    const viewAll = isVi ? "Tất cả" : "View All";
    const navAria = isVi ? "Danh mục sản phẩm" : "Product categories";

    return (
        <section aria-labelledby="category-list-title" className="font-noto-sans">
            <div className="container mx-auto px-2.5 md:px-5 lg:px-30">
                <header className="flex items-center justify-start gap-4 md:gap-8 mb-2 md:mb-7 lg:mb-8">
                    <h2 id="category-list-title" className="text-sm md:text-2xl lg:text-3xl font-semibold text-secondary">{title}</h2>
                    <Link href="/categories" aria-label={viewAll} className="text-xs md:text-base lg:text-xl text-gray-400 md:hover:text-gray-800 transition-colors duration-200">
                        {viewAll} <span aria-hidden="true">&gt;</span>
                    </Link>
                </header>

                <nav aria-label={navAria}>
                    <ul className="flex gap-5 overflow-x-auto pb-1 custom-scrollbar list-none p-0 m-0">
                        {categories.map((category: any) => (
                            <li key={category._id} className="shrink-0 w-[140px] h-[160px] md:w-[163px] md:h-[181px] lg:w-[183px] lg:h-[181px]">
                                <Link
                                    href={`/product/${category.slug}`}
                                    scroll={false}
                                    aria-label={isVi ? `Xem sản phẩm trong danh mục ${category.title}` : `View products in category ${category.title}`}
                                    className={`group relative block w-full h-full rounded-xl overflow-hidden cursor-pointer transition-all duration-300`}
                                >
                                    <figure className="w-full h-full m-0 relative">
                                        {category.imageUrl ? (
                                            <Image src={category.imageUrl}
                                                alt={isVi ? `Hình ảnh danh mục ${category.title}` : `Category image ${category.title}`}
                                                fill
                                                className="object-cover transition-transform duration-300 group-hover:scale-105" />
                                        ) : (
                                            <div className="w-full h-full bg-gray-200" aria-hidden="true" />
                                        )}

                                        <div className={`absolute inset-0 transition-colors duration-300 ${activeSlug === category.slug
                                            ? 'bg-secondary/60'
                                            : 'bg-linear-to-t from-black/50 via-transparent to-transparent opacity-80 group-hover:bg-black/20'
                                            }`} aria-hidden="true" />

                                        <figcaption className="absolute bottom-5 left-0 right-0 text-center px-2">
                                            <span className="text-base lg:text-xl text-white font-semibold">{category.title}</span>
                                        </figcaption>
                                    </figure>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </section>
    );
}