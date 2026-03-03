import Navbar from "../../components/global/Navbar";
import Footer from "../../components/global/Footer";
import { sanityFetch } from "@/sanity/lib/live";
import { NAV_DROPDOWN_QUERY, FOOTER_QUERY } from "@/sanity/lib/queries";

export default async function SiteLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [navResponse, footerResponse] = await Promise.all([
        sanityFetch({ query: NAV_DROPDOWN_QUERY }),
        sanityFetch({ query: FOOTER_QUERY })
    ]);

    const navData = navResponse.data;
    const footerData = footerResponse.data;

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar navData={navData} />
            <main className="grow">{children}</main>
            <Footer data={footerData} />
        </div>
    );
}
