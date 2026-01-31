import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
    product: {
        _id: string;
        name: string;
        slug: string;
        imageUrl: string;
        category: string;
        categorySlug: string; // Added categorySlug
        isBestSeller: boolean;
        specs: {
            dimensions: string;
            material: string;
            collection: string;
        };
    };
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <article itemScope itemType="https://schema.org/Product" className="group h-full">
            <Link href={`/product/${product.categorySlug}/${product.slug}`} className="block h-full" itemProp="url">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-secondary mb-3">
                    {product.imageUrl ? (
                        <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            className="object-cover cursor-pointer transition-transform duration-300 group-hover:scale-105"
                            itemProp="image"
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full w-full">
                            <span className="text-gray-500">No Image</span>
                        </div>
                    )}
                </div>
                <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                        <h3 className="text-sm md:text-base lg:text-2xl font-semibold text-secondary truncate" itemProp="name">
                            {product.name}
                        </h3>
                        <p className="text-xs md:text-sm lg:text-base text-secondary" itemProp="category">
                            {product.category}
                        </p>
                    </div>
                    <span className="shrink-0 text-xs md:text-sm lg:text-base text-white bg-secondary-button px-3 py-1 md:px-4 md:py-1.5 rounded-full transition-colors group-hover:scale-105">
                        Chi tiết
                    </span>
                </div>
            </Link>
        </article>
    );
} 