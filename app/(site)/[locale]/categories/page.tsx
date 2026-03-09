
import { client } from "@/sanity/lib/client";
import { ALL_CATEGORIES_QUERY } from "@/sanity/lib/queries";
import Link from "next/link";
import Image from "next/image";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const revalidate = 60;

export default async function allCategoriesPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const categories = await client.fetch(ALL_CATEGORIES_QUERY, { locale });

    return (
        <div className="container mx-auto px-2.5 md:px-5 lg:px-30 py-8">
            <Breadcrumb items={[
                { label: "Sản phẩm", href: "/product" },
                { label: "Danh mục", href: "/categories" }
            ]} />

            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 border-l-4 border-secondary pl-4">
                Danh mục sản phẩm
            </h1>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
                {categories.map((cat: any) => (
                    <Link
                        key={cat._id}
                        href={`/product/${cat.slug}`}
                        className="group flex flex-col items-center gap-4 p-4 rounded-xl transition-colors"
                    >
                        <div className="relative w-full aspect-square rounded-full overflow-hidden shadow-sm group-hover:shadow-md transition-all border-4 border-white group-hover:border-secondary/20">
                            {cat.imageUrl ? (
                                <Image
                                    src={cat.imageUrl}
                                    alt={cat.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            ) : (
                                <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                                    No Image
                                </div>
                            )}
                        </div>
                        <h3 className="text-lg md:text-xl font-bold text-gray-800 text-center group-hover:text-secondary transition-colors">
                            {cat.title}
                        </h3>
                    </Link>
                ))}
            </div>

            {categories.length === 0 && (
                <div className="text-center text-gray-500 py-20">
                    Chưa có danh mục nào.
                </div>
            )}
        </div>
    );
}
