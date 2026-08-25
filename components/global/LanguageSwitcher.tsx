'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '../../i18n/routing';
import { useTransition } from 'react';
import { Globe } from 'lucide-react';

interface Props {
    isTransparent?: boolean;
}

export default function LanguageSwitcher({ isTransparent = false }: Props) {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    const toggleLanguage = () => {
        const nextLocale = locale === 'vi' ? 'en' : 'vi';
        startTransition(() => {
            const nextHreflang = nextLocale === 'vi' ? 'vi-VN' : 'en-US';
            const alternateLink = document.querySelector(`link[rel="alternate"][hreflang="${nextHreflang}"]`) as HTMLLinkElement;
            if (alternateLink && alternateLink.href) {
                const url = new URL(alternateLink.href);
                window.location.href = url.pathname + url.search;
            } else {
                router.replace(pathname, { locale: nextLocale });
            }
        });
    };

    return (
        <button
            onClick={toggleLanguage}
            disabled={isPending}
            className={`relative flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full border ${isTransparent ? 'border-white/50 hover:bg-white/20 hover:border-white' : 'border-stone-200 hover:border-stone-400 hover:bg-stone-50'} transition-all duration-300 ease-out font-medium text-xs tracking-wider
        ${isPending ? 'opacity-50 cursor-not-allowed' : 'opacity-100'}
        uppercase`}
            aria-label="Toggle language"
        >
            <Globe className={`w-4 h-4 ${isTransparent ? 'text-white' : 'text-stone-600'}`} />
            <span className="text-stone-700 text-lg">{locale === 'vi' ? '🇻🇳' : '🇺🇸'}</span>
        </button>
    );
}
