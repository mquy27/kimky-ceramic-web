'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '../../i18n/routing';
import { useTransition } from 'react';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    const toggleLanguage = () => {
        const nextLocale = locale === 'vi' ? 'en' : 'vi';
        startTransition(() => {
            router.replace(pathname, { locale: nextLocale });
        });
    };

    return (
        <button
            onClick={toggleLanguage}
            disabled={isPending}
            className={`relative flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full border border-stone-200 
        hover:border-stone-400 hover:bg-stone-50 transition-all duration-300 ease-out font-medium text-xs tracking-wider
        ${isPending ? 'opacity-50 cursor-not-allowed' : 'opacity-100'}
        uppercase`}
            aria-label="Toggle language"
        >
            <Globe className="w-3.5 h-3.5 text-stone-600" />
            <span className="text-stone-700 text-lg">{locale === 'vi' ? '🇻🇳' : '🇺🇸'}</span>
        </button>
    );
}
