
"use client"
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { NEW_COLLECTIONS_QUERY } from "@/sanity/lib/queries";
import { client } from "@/sanity/lib/client";
import { ChevronRight } from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect, useState } from "react";

export default function CollectionList() {
    const locale = useLocale();
    const isVi = locale === 'vi';
    const [collections, setCollections] = useState<any[]>([]);

    useEffect(() => {
        const fetchCollections = async () => {
            const data = await client.fetch(NEW_COLLECTIONS_QUERY, { locale });
            setCollections(data);
        };
        fetchCollections();
    }, [locale]);

    if (collections.length < 3) return null;

    const [firstCol, secondCol, thirdCol] = collections;
    const title = isVi ? "Bộ sưu tập mới" : "New Collections";
    const viewAll = isVi ? "Tất cả" : "View All";

    return (
        <section aria-labelledby="new-collections-title" className="font-noto-sans">
            <div className="container mx-auto px-2.5 md:px-5 lg:px-30">
                <header className="flex items-center justify-start gap-4 md:gap-8 mb-2 md:mb-7 lg:mb-8">
                    <h2 id="new-collections-title" className="text-sm md:text-2xl lg:text-3xl font-semibold text-secondary">{title}</h2>
                    <Link href="/collections" aria-label={viewAll} className="text-xs md:text-base lg:text-xl text-gray-400 md:hover:text-gray-800 transition-colors duration-200">
                        {viewAll} <span aria-hidden="true">&gt;</span>
                    </Link>
                </header>

                <div className="grid grid-cols-2 gap-3 md:gap-x-5 md:gap-y-[10px] auto-rows-min" role="list">
                    <Link href={`/collection/${firstCol.slug}`} aria-label={isVi ? `Xem chi tiết bộ sưu tập ${firstCol.title}` : `View collection details: ${firstCol.title}`} className="col-span-2 md:col-span-1 md:row-span-2 w-full aspect-2/1 md:aspect-auto group h-[300px] md:h-[400px] lg:h-[500px] flex items-center justify-center relative hover:opacity-95 transition-opacity" role="listitem">
                        <figure className="w-full h-full m-0 relative">
                            <Image src={firstCol.imageUrl} alt={isVi ? `Ảnh minh họa bộ sưu tập ${firstCol.title}` : `Collection illustration: ${firstCol.title}`} fill className="object-cover rounded-xl" sizes="(max-width: 768px) 100vw, 50vw" />
                            <div className="absolute inset-0 bg-linear-to-t from-black rounded-xl via-transparent to-transparent opacity-80" aria-hidden="true" />
                            <figcaption className="absolute bottom-6 left-6 md:bottom-10 md:left-10 flex items-center text-white">
                                <div className="w-0 overflow-hidden group-hover:w-6 md:group-hover:w-8 lg:group-hover:w-10 transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-100 group-hover:mr-2">
                                    <ChevronRight className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-white" aria-hidden="true" />
                                </div>
                                <div className="flex flex-col gap-1 transition-transform duration-500">
                                    <h3 className="text-sm md:text-xl lg:text-3xl font-semibold whitespace-nowrap">{firstCol.title}</h3>
                                    <p className="text-[10px] md:text-xs lg:text-sm line-clamp-1">{firstCol.subtitle}</p>
                                </div>
                            </figcaption>
                        </figure>
                    </Link>
                    <Link href={`/collection/${secondCol.slug}`} aria-label={isVi ? `Xem chi tiết bộ sưu tập ${secondCol.title}` : `View collection details: ${secondCol.title}`} className="col-span-1 relative flex items-center justify-center group h-[145px] md:h-[195px] lg:h-[245px] w-full aspect-square md:aspect-3/2 hover:opacity-95 transition-opacity" role="listitem">
                        <figure className="w-full h-full m-0 relative">
                            <Image src={secondCol.imageUrl} alt={isVi ? `Ảnh minh họa bộ sưu tập ${secondCol.title}` : `Collection illustration: ${secondCol.title}`} fill className="object-cover rounded-xl" sizes="(max-width: 768px) 50vw, 25vw" />
                            <div className="absolute inset-0 bg-linear-to-t from-black/80 rounded-xl via-transparent to-transparent opacity-80" aria-hidden="true" />
                            <figcaption className="absolute bottom-6 left-6 md:bottom-10 md:left-10 flex items-center text-white">
                                <div className="w-0 overflow-hidden group-hover:w-6 md:group-hover:w-8 lg:group-hover:w-10 transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-100 group-hover:mr-2">
                                    <ChevronRight className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-white" aria-hidden="true" />
                                </div>
                                <div className="flex flex-col gap-1 transition-transform duration-500">
                                    <h3 className="text-sm md:text-xl lg:text-3xl font-semibold whitespace-nowrap">{secondCol.title}</h3>
                                    <p className="text-[10px] md:text-xs lg:text-sm line-clamp-1">{secondCol.subtitle}</p>
                                </div>
                            </figcaption>
                        </figure>
                    </Link>
                    <Link href={`/collection/${thirdCol.slug}`} aria-label={isVi ? `Xem chi tiết bộ sưu tập ${thirdCol.title}` : `View collection details: ${thirdCol.title}`} className="col-span-1 relative flex items-center justify-center group h-[145px] md:h-[195px] lg:h-[245px] w-full aspect-square md:aspect-3/2 hover:opacity-95 transition-opacity" role="listitem">
                        <figure className="w-full h-full m-0 relative">
                            <Image src={thirdCol.imageUrl} alt={isVi ? `Ảnh minh họa bộ sưu tập ${thirdCol.title}` : `Collection illustration: ${thirdCol.title}`} fill className="object-cover rounded-xl" sizes="(max-width: 768px) 50vw, 25vw" />
                            <div className="absolute inset-0 bg-linear-to-t from-black/80 rounded-xl via-transparent to-transparent opacity-80" aria-hidden="true" />
                            <figcaption className="absolute bottom-6 left-6 md:bottom-10 md:left-10 flex items-center text-white">
                                <div className="w-0 overflow-hidden group-hover:w-6 md:group-hover:w-8 lg:group-hover:w-10 transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-100 group-hover:mr-2">
                                    <ChevronRight className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-white" aria-hidden="true" />
                                </div>
                                <div className="flex flex-col gap-1 transition-transform duration-500">
                                    <h3 className="text-sm md:text-xl lg:text-3xl font-semibold whitespace-nowrap">{thirdCol.title}</h3>
                                    <p className="text-[10px] md:text-xs lg:text-sm line-clamp-1">{thirdCol.subtitle}</p>
                                </div>
                            </figcaption>
                        </figure>
                    </Link>
                </div>
            </div>
        </section>
    );
}