import Image from "next/image";
import { useLocale } from 'next-intl';
import LazyVideo from '@/components/ui/LazyVideo'

interface TimelineProps {
    title?: string;
    description?: string;
    duration?: string;
    mediaType?: 'image' | 'video';
    image?: string;
    video?: string;
    reverse?: boolean;
    stepIndex?: number;
}

export default function Timeline({
    title,
    description,
    duration,
    mediaType = 'image',
    image,
    video,
    reverse = false,
    stepIndex = 1
}: TimelineProps) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    return (
        <div className={`flex flex-col md:flex-row p-2.5 gap-6 lg:gap-16 items-center ${reverse ? 'md:flex-row-reverse' : ''}`}>
            {/* Nội dung */}
            <div className="flex-1 w-full relative">
                <div className="flex items-start gap-4 mb-4">
                    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-black text-white text-lg font-bold shrink-0">
                        {stepIndex}
                    </span>
                    <div>
                        <h4 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{title}</h4>
                        {duration && (
                            <span className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 text-sm font-medium text-gray-700 rounded-full mb-4">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {duration}
                            </span>
                        )}
                        <p className="text-gray-600 leading-relaxed text-base md:text-lg whitespace-pre-wrap">{description}</p>
                    </div>
                </div>
            </div>

            {/* Media */}
            <div className="flex-1 w-full">
                {(image || video) ? (
                    <div className="relative aspect-4/3 w-full rounded-2xl overflow-hidden shadow-sm bg-gray-100">
                        {mediaType === 'video' && video ? (
                            <LazyVideo
                                src={video}
                                poster={image}
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                            />
                        ) : (image ? (
                            <Image
                                src={image}
                                alt={title || (isVi ? "Hình ảnh quy trình" : "Timeline image")}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover w-full h-full"
                            />
                        ) : null)}
                    </div>
                ) : (
                    <div className="hidden md:block"></div>
                )}
            </div>
        </div>
    );
}