
import { sanityFetch } from "@/sanity/lib/live";
import { POST_DETAILS_QUERY } from "@/sanity/lib/queries";
import RenderBody from "@/components/blog/RenderBody";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface BlogPostProps {
    params: Promise<{
        slug: string;
        locale: string;
    }>
}

export async function generateMetadata({ params }: BlogPostProps) {
    const { slug, locale } = await params;
    const { data: post } = await sanityFetch({
        query: POST_DETAILS_QUERY,
        params: { slug, locale }
    });

    if (!post) {
        return {
            title: 'Not Found',
        }
    }

    return {
        title: `${post.title} - Kim Ky Ceramic`,
    }
}

export default async function BlogPostPage({ params }: BlogPostProps) {
    const { slug, locale } = await params;
    const { data: post } = await sanityFetch({
        query: POST_DETAILS_QUERY,
        params: { slug, locale }
    });

    if (!post) {
        notFound();
    }

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        image: post.mainImage ? [post.mainImage] : [],
        datePublished: post._createdAt,
        dateModified: post._createdAt,
        description: post.description,
        author: {
            '@type': 'Organization',
            name: 'Kim Kỳ Ceramics',
            url: 'https://kimkyceramic.com'
        },
    }

    return (
        <article className="min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {/* <div className="bg-gray-50 py-12 border-b border-gray-100">
                <div className="container mx-auto px-4 max-w-4xl">
                    <Link href="/blog" className="inline-flex items-center text-gray-500 hover:text-indigo-600 mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Quay lại trang Blog
                    </Link>

                    <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                        {post.title}
                    </h1>

                    <div className="flex items-center text-gray-500 text-sm md:text-base">
                        <time dateTime={post._createdAt}>
                            {new Date(post._createdAt).toLocaleDateString('vi-VN', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </time>
                    </div>
                </div>
            </div> */}

            <div className="">
                <RenderBody content={post.content} />
            </div>
        </article>
    );
}
