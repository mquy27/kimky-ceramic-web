
import { RELATED_PRODUCTS_QUERY } from "@/sanity/lib/queries"
import ProductCard from "./ProductCard"
import { client } from "@/sanity/lib/client"
interface ProductRelatedProps {
    categorySlug: string;
    currentSlug: string;
    locale: string;
}
export default async function SimilarProduct({ categorySlug, currentSlug, locale }: ProductRelatedProps) {
    const products = await client.fetch(RELATED_PRODUCTS_QUERY, { categorySlug, currentSlug, locale });
    if (products.length === 0) return null;
    return (
        <section aria-labelledby="similar-products-title" className="container mx-auto mt-10 md:mt-20 lg:mt-28 flex flex-col items-start justify-start gap-3 md:gap-8">
            <h2 id="similar-products-title" className="text-xs md:text-base lg:text-2xl font-medium">
                {locale === 'vi' ? "Sản phẩm tương tự" : "Similar Products"}
            </h2>
            <ul className="flex overflow-x-auto custom-scrollbar gap-5 w-full pb-8 snap-x">
                {products.map((product: any) => {
                    return (
                        <li key={product._id} className="min-w-[160px] w-[160px] md:min-w-[280px] md:w-[280px] snap-start">
                            <ProductCard product={product} />
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}