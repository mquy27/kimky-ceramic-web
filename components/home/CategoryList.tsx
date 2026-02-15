import Link from "next/link";
import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { ALL_CATEGORIES_QUERY } from "@/sanity/lib/queries";
interface CategoryListProps {
    activeSlug?: string;
}

export default async function CategoryList({ activeSlug }: CategoryListProps) {
    const categories = await client.fetch(ALL_CATEGORIES_QUERY);

    return (
        <section className="font-noto-sans">
            <div className="container mx-auto px-2.5 md:px-5 lg:px-30">
                <div className="flex items-center justify-start gap-4 md:gap-8 mb-2 md:mb-7 lg:mb-8">
                    <h2 className="text-sm md:text-2xl lg:text-3xl font-semibold text-secondary">Xem theo danh mục</h2>
                    <Link href="/categories" className="text-xs md:text-base lg:text-xl text-gray-400 md:hover:text-gray-800 transition-colors duration-200">Tất cả &gt;</Link>
                </div>

                <div className="flex gap-5 overflow-x-auto pb-1 custom-scrollbar">
                    {categories.map((category: any) => (
                        <Link key={category._id}
                            href={`/product/${category.slug}`}
                            scroll={false}
                            className={`group relative shrink-0 w-[140px] h-[160px] md:w-[163px] md:h-[181px] lg:w-[183px] lg:h-[181px] rounded-xl overflow-hidden cursor-pointer transition-all duration-300`}
                        >
                            {category.imageUrl ? (
                                <Image src={category.imageUrl}
                                    alt={category.title}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover:scale-105" />
                            ) : (
                                <div className="w-full h-full bg-gray-200" />
                            )}

                            {/* Overlay: Mặc định tối nhẹ, Active thì sáng màu thương hiệu (hoặc đậm hơn tùy ý) */}
                            <div className={`absolute inset-0 transition-colors duration-300 ${activeSlug === category.slug
                                ? 'bg-secondary/60'
                                : 'bg-linear-to-t from-black/50 via-transparent to-transparent opacity-80 group-hover:bg-black/20'
                                }`} />

                            <div className="absolute bottom-5 left-0 right-0 text-center px-2">
                                <span className="text-base lg:text-xl text-white font-semibold">{category.title}</span>
                            </div>
                        </Link>
                    ))}

                </div>
            </div>
        </section>
    );
}