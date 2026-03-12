import { sanityFetch } from "@/sanity/lib/live";
import { HOME_PAGE_QUERY } from "@/sanity/lib/queries";
import HeroBento from "@/components/home/HeroBento";
import WideBanner from "@/components/home/WideBanner";
import MagazineGrid from "@/components/home/MagazineGrid";
import NewArrivals from "@/components/home/NewArrivals";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const { data } = await sanityFetch({ query: HOME_PAGE_QUERY, params: { locale } });

    if (!data) {
        return (
            <div className="p-8 min-h-screen flex items-center justify-center">
                <p>{locale === 'vi' ? "Vui lòng tạo dữ liệu Trang chủ trên Sanity Studio." : "Please create Home page data on Sanity Studio."}</p>
            </div>
        );
    }

    return (
        <main className="px-4 max-w-7xl mx-auto lg:mx-[120px] mt-20">
            {data.sections?.map((section: any, index: number) => {
                switch (section._type) {
                    case 'homeHero':
                        return <HeroBento key={index} data={section} />;
                    case 'homeBanner':
                        return <WideBanner key={index} data={section} />;
                    case 'homeMagazine':
                        return <MagazineGrid key={index} data={section} />;
                    case 'homeSplitBanner':
                        return <NewArrivals key={index} data={section} />;
                    default:
                        return null;
                }
            })}
        </main>
    );
}
