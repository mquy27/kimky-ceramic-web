
import { sanityFetch } from "@/sanity/lib/live";
import { ALL_POSTS_QUERY } from "@/sanity/lib/queries";
import Link from "next/link";
import Image from "next/image";

import BlogCard from "@/components/blog/BlogCard";

export const metadata = {
    title: 'Blog - Kim Ky Ceramic',
    description: 'Latest stories about the process of creating beautiful ceramic products',
};

export default async function BlogPage() {
    const { data: posts } = await sanityFetch({ query: ALL_POSTS_QUERY });

    return (
        <section className="w-full px-4 lg:px-6 2xl:px-30 py-16">
            <div className="flex flex-col items-start lg:mt-20 mb-8">
                <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-2">Stories and Journeys.</h1>
                <p className="text-xl text-secondary">Latest stories about the process of creating beautiful ceramic products</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 gap-x-8">
                {posts.map((post: any, index: number) => {
                    let spanClass = "md:col-span-4";
                    let aspectRatioClass = "aspect-square";

                    const position = index % 6;

                    if (position === 0) {
                        spanClass = "md:col-span-12";
                        aspectRatioClass = "aspect-[21/9]";
                    } else if (position === 1 || position === 2) {
                        spanClass = "md:col-span-6";
                        aspectRatioClass = "aspect-[4/3] md:aspect-video";
                    }

                    return (
                        <div key={post._id} className={spanClass}>
                            <BlogCard post={post} aspectRatio={aspectRatioClass} />
                        </div>
                    );
                })}
            </div>

            {posts.length === 0 && (
                <div className="text-center text-gray-500 py-12 col-span-12">
                    Chưa có bài viết nào.
                </div>
            )}
        </section>
    );
}
