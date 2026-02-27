import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroBento({ data }: { data: any }) {
    if (!data) return null;

    return (
        <section className="mb-8 md:mb-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 h-auto md:h-[600px]">
                {/* Cột trái: Văn bản */}
                <div className="md:col-span-6 bg-[#F8F5F0] rounded-2xl flex flex-col justify-center items-start p-8 md:p-16 h-full"> {/* Match the color from the design */}
                    <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mb-8 text-white font-bold text-2xl">
                        K
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-blue-900 mb-6 font-serif">
                        {data.heading}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-md font-light">
                        {data.subheading}
                    </p>
                    {data.buttonText && (
                        <Link
                            href={data.buttonLink || "/product"}
                            className="inline-flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-800 text-white rounded-full px-8 py-3 text-sm font-medium transition-colors"
                        >
                            {data.buttonText}
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    )}
                </div>

                {/* Cột phải: Hình ảnh dọc */}
                <div className="md:col-span-6 h-[400px] md:h-full rounded-2xl overflow-hidden relative group">
                    {data.rightImageUrl ? (
                        <>
                            <Image
                                src={data.rightImageUrl}
                                alt={data.rightImageCaption || "Image"}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                                priority
                            />
                            {/* Chữ nhỏ trên ảnh */}
                            {data.rightImageCaption && (
                                <div className="absolute top-6 left-6 z-10">
                                    <span className="bg-white/90 backdrop-blur text-sm px-4 py-2 font-medium rounded-full">
                                        {data.rightImageCaption}
                                    </span>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                            [Chưa có ảnh Hero]
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
