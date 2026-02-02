
import { RELATED_PRODUCTS_QUERY } from "@/sanity/lib/queries"
import ProductCard from "./ProductCard"
import { client } from "@/sanity/lib/client"
interface ProductRelatedProps {
    categorySlug: string;
    currentSlug: string;
}
export default async function SimilarProduct({ categorySlug, currentSlug }: ProductRelatedProps) {
    const products = await client.fetch(RELATED_PRODUCTS_QUERY, { categorySlug, currentSlug });
    if (products.length === 0) return null;
    return (
        <section className="container mx-auto mt-10 md:mt-20 lg:mt-28 flex flex-col items-start justify-start gap-3 md:gap-8">
            <h2 className="text-xs md:text-base lg:text-2xl font-medium">Sản phẩm tương tự</h2>
            <div className="flex overflow-x-auto custom-scrollbar gap-5 w-full pb-8 snap-x">
                {products.map((product: any) => {
                    return (
                        <div key={product._id} className="min-w-[160px] w-[160px] md:min-w-[280px] md:w-[280px] snap-start">
                            <ProductCard product={product} />
                        </div>
                    )
                })}
            </div>
        </section>
    )
}