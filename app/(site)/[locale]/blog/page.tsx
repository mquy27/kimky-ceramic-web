
import { sanityFetch } from "@/sanity/lib/live";
import { PAGINATED_POSTS_QUERY } from "@/sanity/lib/queries";
import BlogList from "@/components/blog/BlogList";

export const metadata = {
    title: 'Blog - Kim Ky Ceramic',
    description: 'Latest stories about the process of creating beautiful ceramic products',
};

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const limit = 9;
    const start = 0;
    const end = limit - 1;

    //lay du lieu bai viet 9 posts dau tien va tra ve tong so luong de phan trang vo han
    const [postsResponse] = await Promise.all([
        sanityFetch({ query: PAGINATED_POSTS_QUERY, params: { start, end, locale } })
    ]);
    const posts = postsResponse.data;

    return (
        <section className="w-full px-4 lg:px-6 2xl:px-30 py-16">
            <div className="flex flex-col items-start lg:mt-20 mb-8">
                <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-2">Câu chuyện và hành trình</h1>
                <p className="text-xl text-secondary">Những câu chuyện mới nhất về hành trình tạo ra những sản phẩm gốm tuyệt đẹp.</p>
            </div>

            <BlogList initialPosts={posts} />
        </section>
    );
}
