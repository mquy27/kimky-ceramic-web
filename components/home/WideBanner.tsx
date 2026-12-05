"use client"
import { Link } from '@/i18n/routing';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useLocale } from "next-intl";
import LazyVideo from '@/components/ui/LazyVideo'

export default function WideBanner({ data }: { data: any }) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    if (!data) return null;

    return (
        <section className="mb-5 lg:mb-10 font-noto-sans">
            <div className='h-[393px] md:h-[350px] lg:h-[480px] overflow-hidden relative'>
                {data.post && (
                    <Link
                        href={`/blog/${data.post.slug}`}
                        className='relative block group overflow-hidden rounded-xl w-full h-full'
                        aria-label={isVi ? `Xem chi tiết bài viết: ${data.post.title}` : `Read article: ${data.post.title}`}
                    >
                        {data.post.bannerType === 'video' && data.post.videoUrl ? (
                            <LazyVideo
                                src={data.post.videoUrl}
                                poster={data.post.imageUrl}
                                muted
                                loop
                                playsInline
                                className="object-cover w-full h-full absolute inset-0"
                            />
                        ) : (
                            <Image
                                src={data.post.imageUrl}
                                alt={data.post.title || (isVi ? 'Ảnh biểu ngữ' : 'Banner image')}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                priority
                                sizes="100vw"
                            />
                        )}
                        <div className='absolute inset-0 bg-linear-to-t from-black/50 to-transparent'></div>
                        <div className='absolute bottom-2 md:bottom-4 lg:bottom-6 left-2 md:left-4 lg:left-6 right-2 md:right-4 lg:right-6 z-10 transform opacity-100 transition-all duration-300'>
                            <div className='md:px-4 md:py-2 rounded-xl flex items-center group'>
                                <div className='flex flex-col gap-2 md:gap-4 w-full'>
                                    <div className='flex items-end group-hover:gap-2 w-full'>
                                        <ArrowRight className='w-0 h-8 group-hover:w-8 text-white shrink-0 transition-all duration-300 mr-2' />
                                        <div className='flex flex-col w-full min-w-0'>
                                            <span className='text-white text-sm md:text-lg truncate opacity-90'>{data.post.description}</span>
                                            <span className='font-bold text-white truncate text-lg md:text-2xl'>{data.post.title}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                )}
            </div>
        </section>
    );
}