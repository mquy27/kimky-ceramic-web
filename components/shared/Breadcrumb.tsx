"use client"
import { Link } from "@/i18n/routing";
import { ChevronRight } from "lucide-react";
import { useLocale } from "next-intl";

interface BreadcrumbProps {
    items: { label: string; href: string }[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    const baseUrl = "https://kimkyceramic.com";

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": isVi ? "Trang chủ" : "Home",
                "item": `${baseUrl}/${locale}`
            },
            ...items.map((item, index) => ({
                "@type": "ListItem",
                "position": index + 2,
                "name": item.label,
                "item": `${baseUrl}/${locale}${item.href}`
            }))
        ]
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <nav aria-label={isVi ? "Đường dẫn trang" : "Breadcrumb"} className="text-xs md:text-sm text-gray-500 mb-6 leading-relaxed">
                <ol className="flex items-center flex-wrap list-none p-0 m-0">
                    <li className="flex items-center">
                        <Link href="/" className="hover:text-secondary transition-colors">
                            {isVi ? "Trang chủ" : "Home"}
                        </Link>
                    </li>
                    {items.map((item, index) => (
                        <li key={item.href} className="flex items-center">
                            <ChevronRight className="w-4 h-4 mx-1 md:mx-2 inline-block align-middle" aria-hidden="true" />
                            <Link
                                href={item.href}
                                className={`${index === items.length - 1 ? "font-semibold text-secondary" : "hover:text-secondary"} transition-colors`}
                                aria-current={index === items.length - 1 ? "page" : undefined}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ol>
            </nav>
        </>
    );
}