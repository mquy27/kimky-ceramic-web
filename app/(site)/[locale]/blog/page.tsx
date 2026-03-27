
import { sanityFetch } from "@/sanity/lib/live";
import { PAGINATED_POSTS_QUERY } from "@/sanity/lib/queries";
import BlogList from "@/components/blog/BlogList";
import { Metadata } from "next";

interface BlogPageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
    const { locale } = await params;
    
    const isVi = locale === 'vi';
    const title = isVi ? 'Câu chuyện và Hành trình - Kim Kỳ Ceramics' : 'Stories and Journeys - Kim Kỳ Ceramics';
    const description = isVi 
        ? 'Khám phá những câu chuyện mới nhất về hành trình tạo ra những sản phẩm gốm nghệ thuật tại Kim Kỳ Ceramics.' 
        : 'Explore the latest stories about the journey of creating artistic ceramic products at Kim Ky Ceramics.';

    return {
        title,
        description,
        alternates: {
            canonical: `/${locale}/blog`,
            languages: {
                'vi-VN': '/vi/blog',
                'en-US': '/en/blog',
            },
        },
        openGraph: {
            title,
            description,
            type: 'website',
            locale: locale === 'vi' ? 'vi_VN' : 'en_US',
        }
    };
}

export default async function BlogPage({ params }: BlogPageProps) {
    const { locale } = await params;
    const limit = 9;
    const start = 0;
    const end = limit - 1;

    const [postsResponse] = await Promise.all([
        sanityFetch({ query: PAGINATED_POSTS_QUERY, params: { start, end, locale } })
    ]);
    const posts = postsResponse.data;

    const isVi = locale === 'vi';

    return (
        <section className="w-full px-4 max-w-7xl mx-auto py-16">
            <div className="flex flex-col items-start lg:mt-20 mb-8">
                <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-2">
                    {isVi ? 'Câu chuyện và hành trình' : 'Stories & Journeys'}
                </h1>
                <p className="text-xl text-secondary">
                    {isVi 
                        ? 'Những câu chuyện mới nhất về hành trình tạo ra những sản phẩm gốm tuyệt đẹp.' 
                        : 'The latest stories about the journey of creating beautiful ceramic objects.'}
                </p>
            </div>

            <BlogList initialPosts={posts} />
        </section>
    );
}
