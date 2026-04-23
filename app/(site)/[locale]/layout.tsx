
import Navbar from "../../../components/global/Navbar";
import Footer from "../../../components/global/Footer";
import { sanityFetch } from "@/sanity/lib/live";
import { NAV_DROPDOWN_QUERY, FOOTER_QUERY } from "@/sanity/lib/queries";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Metadata } from "next";

interface LayoutProps {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
    const { locale } = await params;
    const isVi = locale === 'vi';

    const title = {
        template: '%s | Kim Kỳ Ceramics',
        default: isVi ? 'Kim Kỳ Ceramics - Gốm nghệ thuật thủ công' : 'Kim Ky Ceramics - Handcrafted Artistic Ceramics',
    };

    const description = isVi
        ? 'Kim Kỳ Ceramics cung cấp các sản phẩm gốm sứ nghệ thuật thủ công cao cấp, mang đậm nét văn hóa Việt Nam.'
        : 'Kim Ky Ceramics offers premium handcrafted artistic ceramics, deeply rooted in Vietnamese culture.';

    return {
        title,
        description,
        keywords: [
            'gốm sứ', 'gốm nghệ thuật', 'gốm thủ công', 'Kim Kỳ Ceramics', 
            'ceramics', 'handcrafted ceramics', 'artistic ceramics', 'Vietnam ceramics'
        ],
        metadataBase: new URL('https://www.kimky.vn'),
        alternates: {
            canonical: `/${locale}`,
            languages: {
                'vi-VN': '/vi',
                'en-US': '/en',
            },
        },
        openGraph: {
            title,
            description,
            url: 'https://www.kimky.vn',
            siteName: 'Kim Kỳ Ceramics',
            locale: isVi ? 'vi_VN' : 'en_US',
            type: 'website',
            images: [
                {
                    url: '/og-image.jpg', // Ensure this exists in public folder
                    width: 1200,
                    height: 630,
                    alt: 'Kim Kỳ Ceramics',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: title.default,
            description,
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
        verification: {
            google: 'UtyziLH0Orf68xT7lGh9UojxZyz2A-WUrEUKRb31XN0',
        },
    };
}

export default async function SiteLayout({
    children,
    params
}: LayoutProps) {
    const { locale } = await params;
    const [navResponse, footerResponse] = await Promise.all([
        sanityFetch({ query: NAV_DROPDOWN_QUERY, params: { locale } }),
        sanityFetch({ query: FOOTER_QUERY, params: { locale } })
    ]);

    const messages = await getMessages();
    const navData = navResponse.data;
    const footerData = footerResponse.data;

    const orgJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Kim Kỳ Ceramics',
        url: 'https://www.kimky.vn',
        logo: 'https://www.kimky.vn/kimky-logo.png',
        description: 'Premium handcrafted artistic ceramics from Vietnam.',
        address: {
            '@type': 'PostalAddress',
            addressCountry: 'VN',
            addressLocality: 'Hanoi', // Adjust as needed
        },
        contactPoint: {
            '@type': 'ContactPoint',
            telephone: footerData?.phones?.[0]?.phone || '',
            contactType: 'customer service',
        },
        sameAs: [
            footerData?.facebook || '',
            footerData?.instagram || '',
            footerData?.tiktok || '',
        ].filter(Boolean),
    };

    return (
        <NextIntlClientProvider messages={messages} locale={locale}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
            />
            <div className="flex flex-col min-h-screen">
                <Navbar navData={navData} />
                <main className="grow">{children}</main>
                <Footer data={footerData} />
            </div>
        </NextIntlClientProvider>
    );
}
