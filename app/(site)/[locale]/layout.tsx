import Navbar from "../../../components/global/Navbar";
import Footer from "../../../components/global/Footer";
import { sanityFetch } from "@/sanity/lib/live";
import { NAV_DROPDOWN_QUERY, FOOTER_QUERY } from "@/sanity/lib/queries";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';


export default async function SiteLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const [navResponse, footerResponse] = await Promise.all([
        sanityFetch({ query: NAV_DROPDOWN_QUERY, params: { locale } }),
        sanityFetch({ query: FOOTER_QUERY, params: { locale } })
    ]);

    const messages = await getMessages();
    const navData = navResponse.data;
    const footerData = footerResponse.data;


    return (
        <NextIntlClientProvider messages={messages} locale={locale}>
            <div className="flex flex-col min-h-screen">
                <Navbar navData={navData} />
                <main className="grow">{children}</main>
                <Footer data={footerData} />
            </div>
        </NextIntlClientProvider>
    );
}
