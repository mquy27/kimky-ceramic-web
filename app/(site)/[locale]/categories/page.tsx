
import { sanityFetch } from "@/sanity/lib/live";
import { ALL_CATEGORIES_QUERY } from "@/sanity/lib/queries";
import Link from "next/link";
import Image from "next/image";
import Breadcrumb from "@/components/shared/Breadcrumb";
import { Metadata } from 'next';

export const revalidate = 60;

interface CategoriesPageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: CategoriesPageProps): Promise<Metadata> {
    const { locale } = await params;
    const isVi = locale === 'vi';

    const title = isVi ? 'Danh mục Sản phẩm - Kim Kỳ Ceramics' : 'Product Categories - Kim Ky Ceramics';
    const description = isVi
        ? 'Khám phá bộ sưu tập gốm nghệ thuật đa dạng tại Kim Kỳ Ceramics qua các danh mục sản phẩm đặc sắc.'
        : 'Explore the diverse collection of artistic ceramics at Kim Ky Ceramics through our featured product categories.';

    return {
        title,
        description,
        alternates: {
            canonical: `/${locale}/categories`,
            languages: {
                'vi-VN': '/vi/categories',
                'en-US': '/en/categories',
            },
        },
        openGraph: {
            title,
            description,
            type: 'website',
            locale: locale === 'vi' ? 'vi_VN' : 'en_US',
        }
    };
}

export default async function allCategoriesPage({ params }: CategoriesPageProps) {
    const { locale } = await params;
    const isVi = locale === 'vi';

    const { data: categories } = await sanityFetch({
        query: ALL_CATEGORIES_QUERY,
        params: { locale }
    });

    return (
        <div className="container mx-auto px-2.5 md:px-5 lg:px-30 py-8">
            <Breadcrumb items={[
                { label: isVi ? "Sản phẩm" : "Products", href: "/product" },
                { label: isVi ? "Danh mục" : "Categories", href: "/categories" }
            ]} />

            <h1 className="text-3xl md:text-5xl font-bold mb-12 text-gray-900 border-l-4 border-secondary pl-4">
                {isVi ? "Danh mục sản phẩm" : "Product Categories"}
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
                                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                    sizes="(max-width: 768px) 50vw, 25vw"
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
                    {isVi ? "Chưa có danh mục nào." : "No categories found."}
                </div>
            )}
        </div>
    );
}
