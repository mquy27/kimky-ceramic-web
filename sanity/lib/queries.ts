import { groq } from "next-sanity";

// 1. Danh sách tất cả product
export const ALL_PRODUCTS_QUERY = groq`
    *[_type == "product"] | order(_createdAt desc) {
        _id,
        name,
        "slug": slug.current,
        "category": category->title,
        "image": images[0].asset->url,
        isBestSeller,
        specs
    }
`

// 2. Lấy chi tiết product
export const PRODUCT_DETAILS_QUERY = groq`
    *[_type == "product" && slug.current == $slug][0] {
        _id,
        name,
        "slug": slug.current,
        "category": category->title,
        "images": images[].asset->url,
        description_product,
        specs,
        isBestSeller
    }
`

// 3. Lấy danh sách các sản phẩm topbestseller
export const BEST_SELLER_PRODUCTS_QUERY = groq`
    *[_type == "product" && isBestSeller == true] | order(_createdAt desc) {
        _id,
        name,
        "slug": slug.current,
        "category": category->title,
        "image": images[0].asset->url,
        isBestSeller,
        specs
    }
`

// 4. Lấy dữ liệu cho trang Product Page (gồm settings và list products)
export const PRODUCT_PAGE_DATA_QUERY = groq`
    {
        "products": *[_type == "product"] | order(_createdAt desc) {
            _id,
            name,
            "slug": slug.current,
            "category": category->title,
            "imageUrl": images[0].asset->url,
            isBestSeller,
            specs
        },
        "settings": *[_type == "productPage"][0] {
            title,
            "bannerImage": bannerImage.asset->url
        }
    }
`

// 5. Lấy danh sách tất cả danh mục
export const ALL_CATEGORIES_QUERY = groq`
    *[_type == "category"] | order(title asc) {
        _id,
        title,
        "slug": slug.current,
        "imageUrl": image.asset->url,
        description
    }
`

// 6. Lấy 3 bộ sưu tập mới nhất
export const NEW_COLLECTIONS_QUERY = groq`
    *[_type == "collection"] | order(_createdAt desc)[0..2] {
        _id,
        title,
        subtitle,
        "slug": slug.current,
        "imageUrl": image.asset->url
    }
`