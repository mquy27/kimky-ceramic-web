import { Link } from '@/i18n/routing';

interface CTAButtonProps {
    ctaText?: string;
    ctaUrl?: string;
    ctaStyle?: 'arrowLine' | 'button' | 'underline';
}

export default function CTAButton({ ctaText, ctaUrl, ctaStyle = 'arrowLine' }: CTAButtonProps) {
    if (!ctaText || !ctaUrl) return null;

    // Đảm bảo link bắt đầu bằng '/' nếu là link nội bộ để tránh lỗi relative path (ví dụ: 'product' thành '/product')
    const formattedUrl = ctaUrl.startsWith('http') || ctaUrl.startsWith('mailto:') || ctaUrl.startsWith('tel:') || ctaUrl.startsWith('/')
        ? ctaUrl
        : `/${ctaUrl}`;

    if (ctaStyle === 'arrowLine') {
        return (
            <Link href={formattedUrl} className="group w-full block mt-8 md:mt-12">
                <div className="flex items-center justify-between border-t border-b border-gray-200 py-6">
                    <span className="text-lg text-black">{ctaText}</span>
                    <svg className="w-6 h-6 text-black transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="square" strokeMiterlimit="10" strokeWidth="1.5" d="M5 12h14M12 5l7 7-7 7"></path>
                    </svg>
                </div>
            </Link>
        )
    }

    if (ctaStyle === 'button') {
        return (
            <div className="mt-8 flex justify-center w-full">
                <Link href={formattedUrl} className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-black cursor-pointer">
                    {ctaText}
                </Link>
            </div>
        )
    }

    // Default underline
    return (
        <div className="mt-8 inline-flex">
            <Link href={formattedUrl} className="group inline-flex items-center text-lg font-medium text-black relative">
                <span className="pb-1 border-b-2 border-black group-hover:border-gray-600 transition-colors">{ctaText}</span>
                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="square" strokeMiterlimit="10" strokeWidth="1.5" d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
            </Link>
        </div>
    )
}
