
import { sanityFetch } from "@/sanity/lib/live";
import { ALL_COLLECTIONS_QUERY } from "@/sanity/lib/queries";
import Link from "next/link";
import Image from "next/image";
import Breadcrumb from "@/components/shared/Breadcrumb";
import { ChevronRight } from "lucide-react";
import { Metadata } from "next";

export const revalidate = 60;

interface CollectionsPageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: CollectionsPageProps): Promise<Metadata> {
    const { locale } = await params;
    const isVi = locale === 'vi';
    
    const title = isVi ? 'Bộ sưu tập Gốm - Kim Kỳ Ceramics' : 'Ceramic Collections - Kim Ky Ceramics';
    const description = isVi 
        ? 'Khám phá những bộ sưu tập gốm nghệ thuật độc đáo và sang trọng tại Kim Kỳ Ceramics.' 
        : 'Explore unique and elegant ceramic collections at Kim Ky Ceramics.';

    return {
        title,
        description,
        alternates: {
            canonical: `/${locale}/collections`,
            languages: {
                'vi-VN': '/vi/collections',
                'en-US': '/en/collections',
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

export default async function allCollectionsPage({ params }: CollectionsPageProps) {
    const { locale } = await params;
    const isVi = locale === 'vi';
    const { data: collections } = await sanityFetch({ query: ALL_COLLECTIONS_QUERY, params: { locale } });

    return (
        <div className="container mx-auto px-2.5 md:px-5 lg:px-30 py-8">
            <Breadcrumb items={[
                { label: isVi ? "Bộ sưu tập" : "Collections", href: "/collections" }
            ]} />

            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 border-l-4 border-secondary pl-4">
                {isVi ? "Tất cả Bộ sưu tập" : "All Collections"}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {collections.map((col: any) => (
                    <Link
                        key={col._id}
                        href={`/collection/${col.slug}`}
                        className="group relative h-[300px] w-full block overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                    >
                        <Image
                            src={col.imageUrl}
                            alt={col.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-80" />

                        {/* <div className="absolute bottom-6 left-6 flex items-center gap-2 text-white group">
                            <ChevronRight className="w-6 h-6 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <h3 className="text-2xl font-bold">{col.title}</h3>
                                </div>
                                {col.subtitle && (
                                    <p className="text-sm font-light opacity-90">{col.subtitle}</p>
                                )}
                            </div>
                        </div> */}
                        <div className="absolute bottom-6 left-6 md:bottom-4 md:left-4 flex items-center text-white">
                            <div className="w-0 overflow-hidden group-hover:w-6 md:group-hover:w-8 lg:group-hover:w-10 transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-100 group-hover:mr-2">
                                <ChevronRight className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-white" />
                            </div>
                            <div className="flex flex-col gap-1 transition-transform duration-500">
                                <h3 className="text-xl font-semibold whitespace-nowrap">{col.title}</h3>
                                <p className="text-xs line-clamp-1">{col.subtitle}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {collections.length === 0 && (
                <div className="text-center text-gray-500 py-20">
                    {isVi ? "Chưa có bộ sưu tập nào." : "No collections found."}
                </div>
            )}
        </div>
    );
}
