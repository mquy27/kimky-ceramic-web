import { Link } from "@/i18n/routing";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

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
                {post.bannerType === 'video' && post.mainVideo ? (
                    <video
                        src={post.mainVideo}
                        poster={post.mainImage || undefined}
                        preload="auto"
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="object-cover w-full h-full"
                    />
                ) : post.mainImage ? (
                    <Image
                        src={post.mainImage}
                        alt={post.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 50vw"
                    />
                ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                        No Media
                    </div>
                )}
            </div>

            {/* Content Wrapper - Standard Style for all cards */}
            <div className="relative flex items-end">
                <div className="absolute left-0 bottom-0 pb-[2px] opacity-0 -translate-x-4 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    <ArrowRight className="w-6 h-6 md:w-6 md:h-6 lg:w-8 lg:h-8" />
                </div>
                <div className="flex flex-col gap-2 transition-transform duration-300 group-hover:translate-x-8 lg:group-hover:translate-x-10 w-full pr-8 lg:pr-10">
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
