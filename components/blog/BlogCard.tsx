import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
interface BlogCardProps {
    post: any;
    aspectRatio?: string;
    className?: string;
}

export default function BlogCard({ post, aspectRatio = "aspect-video", className = "" }: BlogCardProps) {
    return (
        <Link href={`/blog/${post.slug}`} className={`group flex flex-col gap-4 h-full ${className}`}>
            {/* Image Wrapper */}
            <div className={`relative w-full lg:h-[550px] h-[390px] overflow-hidden rounded-xl bg-gray-100 ${aspectRatio}`}>
                {post.isFeatured && (
                    <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
                        <span className="text-xs font-semibold text-gray-900 tracking-wide uppercase">Nổi bật</span>
                    </div>
                )}
                {post.mainImage ? (
                    <Image
                        src={post.mainImage}
                        alt={post.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 50vw"
                    />
                ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                        No Image
                    </div>
                )}
            </div>

            {/* Content Wrapper - Standard Style for all cards */}
            <div className="flex items-end gap-2 group">
                <div className="w-0 overflow-hidden group-hover:w-6 md:group-hover:w-6 lg:group-hover:w-8 ease-in-out opacity-0 group-hover:opacity-100 group-hover:mr-2 transition-all duration-300">
                    <ChevronRight className="w-6 h-6 md:w-6 md:h-6 lg:w-8 lg:h-8" />
                </div>
                <div className="flex flex-col gap-2">
                    <span className="text-base text-secondary leading-normal line-clamp-2 pb-1">
                        {post.description}
                    </span>
                    <h2 className="text-xl font-bold text-gray-900 leading-tight line-clamp-2">
                        {post.title}
                    </h2>
                </div>
            </div>
        </Link>
    )
}
