import { client } from "@/sanity/lib/client";
import { PRODUCT_DETAILS_QUERY } from "@/sanity/lib/queries";
import { PortableText } from "@portabletext/react";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/shared/Breadcrumb";
import SimilarProduct from "@/components/product/SimilarProduct";
import ProductGallery from "@/components/product/ProductGallery";
import Link from "next/link";
import { Phone } from "lucide-react";
export const revalidate = 60;

interface ProductDetailPageProps {
    params: Promise<{
        category: string;
        slug: string;
        locale: string;
    }>
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
    const { slug, locale } = await params;
    const product = await client.fetch(PRODUCT_DETAILS_QUERY, { slug, locale });
    const images = product.images || [];

    if (!product) {
        return notFound();
    }

    const toPlainText = (blocks: any = []) => {
        if (!blocks || !Array.isArray(blocks)) return "";
        return blocks
            .map((block: any) => {
                if (block._type !== 'block' || !block.children) {
                    return ''
                }
                return block.children.map((child: any) => child.text).join('')
            })
            .join('\n\n')
    }

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        image: images[0] || "",
        description: toPlainText(product.description_product),
        brand: {
            '@type': 'Brand',
            name: 'Kim Kỳ Ceramics'
        },
        offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'VND',
            price: '0'
        }
    }

    return (
        <div className="container mx-auto px-2.5 md:px-5 lg:px-30 py-10 fade-in animate-in">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Breadcrumb items={[
                { label: "Sản phẩm", href: "/product" },
                { label: product.category, href: `/product/${product.categorySlug}` },
                { label: product.name, href: `/product/${product.categorySlug}/${product.slug}` }
            ]} />
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16">
                <ProductGallery images={images} productName={product.name} />
                <div className="md:col-span-5 relative">
                    <div className="sticky top-24 flex flex-col justify-center gap-2 md:gap-4 lg:gap-8 h-fit">
                        <div>
                            <span className="text-white font-medium px-3 py-1 bg-amber-400 rounded-full text-xs md:text-sm lg:text-lg">
                                {product.category}
                            </span>
                        </div>

                        <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold text-button font-primary">
                            {product.name}
                        </h1>
                        {product.specs && (
                            <ul className="space-y-3 text-gray-600">
                                {product.specs.dimensions && (
                                    <li className="flex items-center gap-3">
                                        <span className="font-semibold text-gray-800 min-w-[100px]">Kích thước:</span>
                                        <span>{product.specs.dimensions}</span>
                                    </li>
                                )}
                                {product.specs.material && (
                                    <li className="flex items-center gap-3">
                                        <span className="font-semibold text-gray-800 min-w-[100px]">Chất liệu:</span>
                                        <span>{product.specs.material}</span>
                                    </li>
                                )}
                                {product.specs.collection && (
                                    <li className="flex items-center gap-3">
                                        <span className="font-semibold text-gray-800 min-w-[100px]">Bộ sưu tập:</span>
                                        <span>{product.specs.collection}</span>
                                    </li>
                                )}
                            </ul>
                        )}

                        {product.description_product && (
                            <div className="prose prose-gray max-w-none text-gray-600 border-t pt-6">
                                <h3 className="text-lg font-bold text-gray-800 mb-2">Mô tả chi tiết</h3>
                                <PortableText value={product.description_product} />
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <SimilarProduct categorySlug={product.categorySlug} currentSlug={product.slug} locale={locale} />
        </div>
    );
}
