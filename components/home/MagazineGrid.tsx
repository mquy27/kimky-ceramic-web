"use client"
import Image from 'next/image'
import { Link } from '@/i18n/routing';
import { ArrowRight } from "lucide-react"
import { useLocale } from "next-intl";
import LazyVideo from '@/components/ui/LazyVideo'

export default function MagazineGrid({ data }: { data: any }) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    if (!data) return null;

    const renderPost = (post: any, index: number, extraClass: string = '') => (
        <Link
            key={post._id || index}
            href={`/blog/${post.slug}`}
            className={`relative block group overflow-hidden rounded-xl w-full h-[393px] md:h-full ${extraClass}`}
            aria-label={isVi ? `Xem chi tiết bài viết: ${post.title}` : `Read article: ${post.title}`}
        >
            {post.bannerType === 'video' && post.videoUrl ? (
                <LazyVideo
                    src={post.videoUrl}
                    poster={post.imageUrl}
                    muted
                    loop
                    playsInline
                    className="object-cover w-full h-full absolute inset-0"
                />
            ) : (
                <Image
                    src={post.imageUrl}
                    alt={post.title || (isVi ? 'Ảnh tạp chí' : 'Magazine image')}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority={index === 0}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            )}
            <div className='absolute inset-0 bg-linear-to-t from-black/50 to-transparent'></div>
            <div className='absolute bottom-2 md:bottom-4 lg:bottom-6 left-2 md:left-4 lg:left-6 right-2 md:right-4 lg:right-6 z-10 transform opacity-100 transition-all duration-300'>
                <div className='lg:px-4 lg:py-2 rounded-xl flex items-center group'>
                    <div className='flex flex-col gap-2 md:gap-4 w-full'>
                        <div className='flex items-end group-hover:gap-2 w-full'>
                            <ArrowRight className='w-0 h-8 group-hover:w-8 text-white shrink-0 transition-all duration-300 mr-2' />
                            <div className='flex flex-col w-full min-w-0'>
                                <span className='text-white text-sm md:text-lg truncate opacity-90'>{post.description}</span>
                                <span className='font-bold text-white truncate text-lg md:text-2xl'>{post.title}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );

    return (
        <section className='mb-5 lg:mb-10 font-noto-sans'>
            <div className='h-auto md:h-[393px] lg:h-[480px] overflow-hidden relative'>
                {data.layout === 'equal-square' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 h-full">
                        {data.posts && data.posts.map((post: any, index: number) => renderPost(post, index))}
                    </div>
                )}

                {data.layout === 'asymmetric' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full w-full">
                        {data.posts && data.posts.map((post: any, index: number) =>
                            renderPost(post, index, index === 0 ? 'md:col-span-2' : 'md:col-span-1')
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}