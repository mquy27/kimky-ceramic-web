import Image from "next/image";
import Link from "next/link";
import { NEW_COLLECTIONS_QUERY } from "@/sanity/lib/queries";
import { client } from "@/sanity/lib/client";

export default async function CollectionList() {
    const collections = await client.fetch(NEW_COLLECTIONS_QUERY);


    const [firstCol, secondCol, thirdCol] = collections;
    return (
        <section>
            <div className="container mx-auto px-2.5 md:px-5 lg:px-30">
                <div className="flex items-center justify-start gap-4 md:gap-8 mb-2 md:mb-7 lg:mb-8">
                    <h2 className="text-sm md:text-2xl lg:text-3xl font-semibold text-secondary">Bộ sưu tập mới</h2>
                    <Link href="/product" className="text-xs md:text-base lg:text-xl text-gray-400 md:hover:text-gray-800 transition-colors duration-200">Tất cả &gt;</Link>
                </div>

                <div className="grid grid-cols-2 gap-3 md:gap-x-5 md:gap-y-[10px] auto-rows-min">
                    <Link href={`/product/collection/${firstCol.slug.current}`} className="col-span-2 md:col-span-1 md:row-span-2 w-full aspect-2/1 md:aspect-auto group h-[300px] md:h-[400px] lg:h-[500px] flex items-center justify-center relative">
                        <Image src={firstCol.imageUrl} alt={firstCol.title} fill className="object-cover rounded-xl" />
                        <div className="absolute inset-0 bg-linear-to-t from-black/80 rounded-xl via-transparent to-transparent opacity-80" />
                        <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-white">
                            <h3 className="text-sm md:text-xl lg:text-3xl font-semibold">{firstCol.title}</h3>
                            <p className="text-[10px] md:text-xs lg:text-sm">{firstCol.subtitle}</p>
                        </div>
                    </Link>
                    <Link href={`/product/collection/${secondCol.slug.current}`} className="col-span-1 relative flex items-center justify-center group h-[145px] md:h-[195px] lg:h-[245px] w-full aspect-square md:aspect-3/2">
                        <Image src={secondCol.imageUrl} alt={secondCol.title} fill className="object-cover rounded-xl" />
                        <div className="absolute inset-0 bg-linear-to-t from-black/80 rounded-xl via-transparent to-transparent opacity-80" />
                        <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-white">
                            <h3 className="text-sm md:text-xl lg:text-3xl font-semibold">{secondCol.title}</h3>
                            <p className="text-[10px] md:text-xs lg:text-sm">{secondCol.subtitle}</p>
                        </div>
                    </Link>
                    <Link href={`/product/collection/${thirdCol.slug.current}`} className="col-span-1 relative flex items-center justify-center group h-[145px] md:h-[195px] lg:h-[245px] w-full aspect-square md:aspect-3/2">
                        <Image src={thirdCol.imageUrl} alt={thirdCol.title} fill className="object-cover rounded-xl" />
                        <div className="absolute inset-0 bg-linear-to-t from-black/80 rounded-xl via-transparent to-transparent opacity-80" />
                        <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-white">
                            <h3 className="text-sm md:text-xl lg:text-3xl font-semibold">{thirdCol.title}</h3>
                            <p className="text-[10px] md:text-xs lg:text-sm">{thirdCol.subtitle}</p>
                        </div>
                    </Link>
                </div>
            </div>

        </section>
    );
}