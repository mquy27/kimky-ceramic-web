
import { sanityFetch } from "@/sanity/lib/live";
import { PRODUCT_DETAILS_QUERY } from "@/sanity/lib/queries";
import { PortableText } from "@portabletext/react";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/shared/Breadcrumb";
import SimilarProduct from "@/components/product/SimilarProduct";
import ProductGallery from "@/components/product/ProductGallery";
import ColorVariantSelector from "@/components/product/ColorVariantSelector";
import { ProductVariantProvider } from "@/components/product/ProductVariantContext";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/seo/JsonLd";

export const revalidate = 60;

interface ProductDetailPageProps {
    params: Promise<{
        category: string;
        slug: string;
        locale: string;
    }>
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
    const { slug, locale, category } = await params;
    const { data: product } = await sanityFetch({
        query: PRODUCT_DETAILS_QUERY,
        params: { slug, locale }
    });

    if (!product) {
        return {
            title: locale === 'vi' ? 'Không tìm thấy sản phẩm' : 'Product Not Found',
        }
    }

    const title = `${product.name} | Kim Kỳ Ceramic`;
    const description = product.description_product
        ? toPlainText(product.description_product).substring(0, 160)
        : (locale === 'vi' ? `Mua ngay ${product.name} chất lượng cao tại Kim Kỳ Ceramic.` : `Buy high-quality ${product.name} at Kim Kỳ Ceramic.`);

    const viTranslation = product.translations?.find((t: any) => t.locale === 'vi');
    const enTranslation = product.translations?.find((t: any) => t.locale === 'en');
    
    const viSlug = viTranslation?.slug || slug;
    const viCategory = viTranslation?.categorySlug || category;
    
    const enSlug = enTranslation?.slug || slug;
    const enCategory = enTranslation?.categorySlug || category;

    return {
        title,
        description,
        alternates: {
            canonical: `/${locale}/product/${category}/${slug}`,
            languages: {
                'vi-VN': `/vi/product/${viCategory}/${viSlug}`,
                'en-US': `/en/product/${enCategory}/${enSlug}`,
            },
        },
        openGraph: {
            title,
            description,
            type: 'article',
            locale: locale === 'vi' ? 'vi_VN' : 'en_US',
            images: product.images?.[0] ? [{ url: product.images[0] }] : [],
        }
    }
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

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
    const { slug, locale, category: categoryParam } = await params;
    const isVi = locale === 'vi';
    const t = await getTranslations("Product");
    const { data: product } = await sanityFetch({
        query: PRODUCT_DETAILS_QUERY,
        params: { slug, locale }
    });

    if (!product) return notFound();

    const images = product.images || [];

    // Unified variants: mainColor + colorVariants
    const allVariants = [];
    if (product.mainColor?.name && product.mainColor?.colorValue) {
        allVariants.push({
            name: product.mainColor.name,
            colorValue: product.mainColor.colorValue,
            images: images // Bind main gallery tightly to this primary color
        });
    }
    if (product.colorVariants && product.colorVariants.length > 0) {
        allVariants.push(...product.colorVariants);
    }

    let offersObj: any = undefined;
    if (product.price) {
        const priceStr = product.price.toString().trim();
        const parts = priceStr.split(/[-~]/);
        if (parts.length === 2) {
            const lowDigits = parts[0].replace(/[^\d]/g, '');
            const highDigits = parts[1].replace(/[^\d]/g, '');
            if (lowDigits && highDigits) {
                const low = Number(lowDigits);
                const high = Number(highDigits);
                offersObj = {
                    '@type': 'AggregateOffer',
                    availability: 'https://schema.org/InStock',
                    priceCurrency: 'VND',
                    lowPrice: Math.min(low, high),
                    highPrice: Math.max(low, high),
                    url: `https://www.kimky.vn/${locale}/product/${categoryParam}/${slug}`
                };
            }
        } 
        
        if (!offersObj) {
            const digits = priceStr.replace(/[^\d]/g, '');
            if (digits) {
                offersObj = {
                    '@type': 'Offer',
                    availability: 'https://schema.org/InStock',
                    priceCurrency: 'VND',
                    price: Number(digits),
                    url: `https://www.kimky.vn/${locale}/product/${categoryParam}/${slug}`
                };
            }
        }
    }

    const jsonLd: any = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        image: images[0] || "",
        description: toPlainText(product.description_product),
        brand: {
            '@type': 'Brand',
            name: 'Kim Kỳ Ceramic'
        },
        category: product.category,
        sku: product._id
    };

    if (offersObj) {
        jsonLd.offers = offersObj;
    }

    return (
        <div className="container mx-auto px-2.5 md:px-5 lg:px-30 py-10 fade-in animate-in">
            <JsonLd data={jsonLd} />
            <Breadcrumb items={[
                { label: isVi ? "Sản phẩm" : "Products", href: "/product" },
                { label: product.category, href: `/product/${product.categorySlug}` },
                { label: product.name, href: `/product/${product.categorySlug}/${product.slug}` }
            ]} />
            
            <ProductVariantProvider initialVariant={null}>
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

                            <p className="text-lg md:text-2xl font-semibold text-gray-800">
                                {product.price || t('contactForPrice')}
                            </p>

                            <ColorVariantSelector variants={allVariants} />

                            {product.specs && (
                                <ul className="space-y-3 text-gray-600">
                                    {product.specs.dimensions && (
                                        <li className="flex items-center gap-3">
                                            <span className="font-semibold text-gray-800 min-w-25">
                                                {isVi ? "Kích thước:" : "Dimensions:"}
                                            </span>
                                            <span>{product.specs.dimensions}</span>
                                        </li>
                                    )}
                                    {product.specs.material && (
                                        <li className="flex items-center gap-3">
                                            <span className="font-semibold text-gray-800 min-w-25">
                                                {isVi ? "Chất liệu:" : "Material:"}
                                            </span>
                                            <span>{product.specs.material}</span>
                                        </li>
                                    )}
                                    {product.specs.collection && (
                                        <li className="flex items-center gap-3">
                                            <span className="font-semibold text-gray-800 min-w-25">
                                                {isVi ? "Bộ sưu tập:" : "Collection:"}
                                            </span>
                                            <span>{product.specs.collection}</span>
                                        </li>
                                    )}
                                </ul>
                            )}

                            {product.description_product && (
                                <div className="prose prose-gray max-w-none text-gray-600 border-t pt-6">
                                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                                        {isVi ? "Mô tả chi tiết" : "Detailed Description"}
                                    </h3>
                                    <PortableText value={product.description_product} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </ProductVariantProvider>
            
            <SimilarProduct categorySlug={product.categorySlug} currentSlug={product.slug} locale={locale} />
        </div>
    );
}
