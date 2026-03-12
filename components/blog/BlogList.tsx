"use client"
import { useState } from "react";
import { useLocale } from "next-intl";
import BlogCard from "./BlogCard";
import ScrollReveal from "../ui/ScrollReveal";
import { fetchMorePosts } from "@/app/(site)/[locale]/blog/action";

export default function BlogList({ initialPosts }: { initialPosts: any[] }) {
    const locale = useLocale();
    const [posts, setPosts] = useState(initialPosts);
    const [hasMore, setHasMore] = useState(initialPosts.length === 9); // initially true if we loaded 9 posts
    const [isLoading, setIsLoading] = useState(false);

    const loadMore = async () => {
        if (isLoading) return;
        setIsLoading(true);
        try {
            const currentLength = posts.length;
            const newPosts = await fetchMorePosts(currentLength, currentLength + 8, locale); // +8 as index runs inclusive or length changes (same as end = start + limit - 1; where limit=9)
            // wait, if currentLength is 9, next chunk is [9..17] -> 9 items.

            if (newPosts.length === 0) {
                setHasMore(false);
            } else {
                setPosts([...posts, ...newPosts]);
                if (newPosts.length < 9) {
                    setHasMore(false);
                }
            }
        } finally {
            setIsLoading(false);
        }
    };

    const isVi = locale === 'vi';
    const noPostsLabel = isVi ? "Chưa có bài viết nào." : "No posts found.";
    const loadMoreLabel = isVi ? "Xem thêm" : "Load more";
    const loadingLabel = isVi ? "Đang tải..." : "Loading...";
    const loadMoreAria = isVi ? "Tải thêm bài viết" : "Load more posts";
    const allLoadedLabel = isVi ? "Đã hiển thị hết bài viết" : "All posts displayed";

    if (!posts || posts.length === 0) {
        return (
            <div className="text-center text-gray-500 py-12 col-span-12">
                {noPostsLabel}
            </div>
        );
    }

    return (
        <div 
            className="flex flex-col items-center"
            itemScope 
            itemType="https://schema.org/Blog"
        >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 gap-x-8 w-full mb-15">
                {posts.map((post: any, index: number) => {
                    let spanClass = "md:col-span-4";
                    let aspectRatioClass = "aspect-square";

                    if (index === 0) {
                        spanClass = "md:col-span-12";
                        aspectRatioClass = "aspect-[21/9]";
                    } else if (index === 1 || index === 2) {
                        spanClass = "md:col-span-6";
                        aspectRatioClass = "aspect-[4/3] md:aspect-video";
                    }

                    return (
                        <div key={`${post._id}-${index}`} className={spanClass}>
                            <BlogCard post={post} aspectRatio={aspectRatioClass} />
                        </div>
                    );
                })}
            </div>

            {hasMore ? (
                <button
                    onClick={loadMore}
                    disabled={isLoading}
                    aria-label={loadMoreAria}
                    className="cursor-pointer w-[300px] h-14 text-white px-3 py-2 bg-black rounded-full text-sm font-medium flex items-center justify-center gap-2 mt-16 mb-30"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span className="sr-only">{loadingLabel}</span>
                        </>
                    ) : (
                        loadMoreLabel
                    )}
                </button>
            ) : (
                <p role="status" aria-live="polite" className="text-black text-sm mt-16 mb-30">
                    {allLoadedLabel}
                </p>
            )}
        </div>
    );
}
