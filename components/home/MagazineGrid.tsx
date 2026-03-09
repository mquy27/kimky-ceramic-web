import Image from 'next/image'
import { Link } from '@/i18n/routing';
import { ArrowRight } from "lucide-react"

export default function MagazineGrid({ data }: { data: any }) {
    if (!data) return null;

    return (
        <section className='mb-5 lg:mb-10 font-noto-sans'>
            <div className='h-auto md:h-[393px] lg:h-[480px] overflow-hidden relative'>
                {data.layout === 'equal-square' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 h-full">
                        {data.posts && data.posts.map((post: any, index: number) => (
                            <Link key={post._id || index} href={`/blog/${post.slug}`} className='relative block group overflow-hidden rounded-xl w-full h-[393px] md:h-full'>
                                {post.bannerType === 'video' && post.videoUrl ? (
                                    <video
                                        src={post.videoUrl}
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        className="object-cover w-full h-full absolute inset-0"
                                    />
                                ) : (
                                    <Image
                                        src={post.imageUrl}
                                        alt={post.title || 'Magazine Image'}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                )}
                                <div className='absolute inset-0 bg-linear-to-t from-black/50 to-transparent'></div>
                                <div className='absolute bottom-2 md:bottom-4 lg:bottom-6 left-2 md:left-4 lg:left-6 right-2 md:right-4 lg:right-6 z-10 transform opacity-100 transition-all duration-300'>
                                    <div className='px-4 py-2 rounded-xl flex items-center group'>
                                        <div className='flex flex-col gap-2 md:gap-4 w-full'>
                                            <div className='flex items-end group-hover:gap-2 w-full'>
                                                <ArrowRight className='w-0 h-8 group-hover:w-8 text-white shrink-0 transition-all duration-300' />
                                                <div className='flex flex-col w-full min-w-0'>
                                                    <span className='text-white text-base md:text-lg truncate'>{post.description}</span>
                                                    <span className='font-bold text-white truncate text-lg md:text-2xl'>{post.title}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {data.layout === 'asymmetric' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full w-full">
                        {data.posts && data.posts.map((post: any, index: number) => (
                            <Link key={post._id || index} href={`/blog/${post.slug}`} className={`relative block group overflow-hidden rounded-xl w-full h-[393px] md:h-full ${index === 0 ? 'md:col-span-2' : 'md:col-span-1'}`}>
                                {post.bannerType === 'video' && post.videoUrl ? (
                                    <video
                                        src={post.videoUrl}
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        className="object-cover w-full h-full absolute inset-0"
                                    />
                                ) : (
                                    <Image
                                        src={post.imageUrl}
                                        alt={post.title || 'Magazine Image'}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                )}
                                <div className='absolute inset-0 bg-linear-to-t from-black/50 to-transparent'></div>
                                <div className='absolute bottom-2 md:bottom-4 lg:bottom-6 left-2 md:left-4 lg:left-6 right-2 md:right-4 lg:right-6 z-10 transform opacity-100 transition-all duration-300'>
                                    <div className='px-4 py-2 rounded-xl flex items-center group'>
                                        <div className='flex flex-col gap-2 md:gap-4 w-full'>
                                            <div className='flex items-end group-hover:gap-2 w-full'>
                                                <ArrowRight className='w-0 h-8 group-hover:w-8 text-white shrink-0 transition-all duration-300' />
                                                <div className='flex flex-col w-full min-w-0'>
                                                    <span className='text-white text-base md:text-lg truncate'>{post.description}</span>
                                                    <span className='font-bold text-white truncate text-lg md:text-2xl'>{post.title}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

        </section>
    )

}