
import { sanityFetch } from "@/sanity/lib/live";
import { POST_DETAILS_QUERY } from "@/sanity/lib/queries";
import RenderBody from "@/components/blog/RenderBody";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { JsonLd } from "@/components/seo/JsonLd";

interface BlogPostProps {
    params: Promise<{
        slug: string;
        locale: string;
    }>
}

import { Metadata } from "next";

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
    const { slug, locale } = await params;
    const { data: post } = await sanityFetch({
        query: POST_DETAILS_QUERY,
        params: { slug, locale }
    });

    if (!post) {
        return {
            title: locale === 'vi' ? 'Không tìm thấy bài viết' : 'Post Not Found',
        }
    }

    const title = `${post.title} - Kim Ky Ceramic`;
    const description = post.description || (locale === 'vi' 
        ? `Khám phá bài viết: ${post.title} tại Kim Kỳ Ceramics.` 
        : `Discover ${post.title} at Kim Ky Ceramics.`);

    const viSlug = post.translations?.find((t: any) => t.locale === 'vi')?.slug || slug;
    const enSlug = post.translations?.find((t: any) => t.locale === 'en')?.slug || slug;

    return {
        title,
        description,
        alternates: {
            canonical: `/${locale}/blog/${slug}`,
            languages: {
                'vi-VN': `/vi/blog/${viSlug}`,
                'en-US': `/en/blog/${enSlug}`,
            },
        },
        openGraph: {
            title,
            description,
            type: 'article',
            publishedTime: post._createdAt,
            locale: locale === 'vi' ? 'vi_VN' : 'en_US',
            images: post.mainImage ? [
                {
                    url: post.mainImage,
                    width: 1200,
                    height: 630,
                    alt: post.title,
                }
            ] : [],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: post.mainImage ? [post.mainImage] : [],
        }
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
        dateModified: post._updatedAt || post._createdAt,
        description: post.description,
        author: {
            '@type': 'Organization',
            name: 'Kim Kỳ Ceramics',
            url: 'https://www.kimky.vn'
        },
        publisher: {
            '@type': 'Organization',
            name: 'Kim Kỳ Ceramics',
            logo: {
                '@type': 'ImageObject',
                url: 'https://www.kimky.vn/kimky_logo.svg'
            }
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `https://www.kimky.vn/${locale}/blog/${slug}`
        }
    }

    return (
        <article className="min-h-screen">
            <JsonLd data={jsonLd} />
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

            {post.tags && post.tags.length > 0 && (
                <div className="mx-auto w-full px-4 max-w-7xl my-5 md:my-16">
                    <div className="flex flex-wrap gap-2 items-center">
                        {post.tags.map((tag: string, index: number) => (
                            <Link 
                                href={`/${locale}/blog?tag=${encodeURIComponent(tag)}`}
                                key={index} 
                                className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full hover:bg-amber-100 hover:text-amber-700 transition-colors cursor-pointer"
                            >
                                #{tag}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </article>
    );
}
