import { groq } from "next-sanity";

// 1. Danh sách tất cả product
export const ALL_PRODUCTS_QUERY = groq`
    *[_type == "product" && (language == $locale || !defined(language))] | order(_createdAt desc) {
        _id,
        name,
        "slug": slug.current,
        "category": category->title,
        "categorySlug": category->slug.current,
        "imageUrl": coalesce(coverImage.asset->url, images[0].asset->url),
          "images": images[].asset->url,
        isBestSeller,
        specs,
        description_product
    }
`

// 2. Lấy chi tiết product
export const PRODUCT_DETAILS_QUERY = groq`
    *[_type == "product" && (language == $locale || !defined(language)) && slug.current == $slug][0] {
        _id,
        name,
        "slug": slug.current,
        "translations": *[_type == "translation.metadata" && references(^._id)][0].translations[]{
            "locale": _key,
            "slug": value->slug.current,
            "categorySlug": value->category->slug.current
        },
        "category": category->title,
        "categorySlug": category->slug.current,
        "images": images[].asset->url,
        mainColor {
            name,
            colorValue
        },
        colorVariants[] {
            name,
            colorValue,
            "images": images[].asset->url
        },
        description_product,
        specs,
        price,
        isBestSeller,
        _updatedAt
    }
`

// 3. Lấy danh sách các sản phẩm topbestseller
export const BEST_SELLER_PRODUCTS_QUERY = groq`
    *[_type == "product" && (language == $locale || !defined(language)) && isBestSeller == true] | order(_createdAt desc) {
        _id,
        name,
        "slug": slug.current,
        "category": category->title,
        "categorySlug": category->slug.current,
        "imageUrl": coalesce(coverImage.asset->url, images[0].asset->url),
          "images": images[].asset->url,
        isBestSeller,
        specs,
        description_product
    }
`

// 4. Lấy dữ liệu cho trang Product Page (gồm settings và list products có filter)
// Query riêng cho ProductList component để hỗ trợ Suspense
export const PRODUCT_LIST_QUERY = groq`
    *[_type == "product" && (language == $locale || !defined(language)) && ($categorySlug == null || category->slug.current == $categorySlug) && ($collectionSlug == null || collection->slug.current == $collectionSlug) && ($searchSlug == null || name match $searchSlug + "*")] | order(_createdAt desc) [$start..$end] {
        _id,
        name,
        "slug": slug.current,
        "category": category->title,
        "categorySlug": category->slug.current,
        "imageUrl": coalesce(coverImage.asset->url, images[0].asset->url),
          "images": images[].asset->url,
        isBestSeller,
        specs,
        price,
        description_product
    }
`

// 4. Lấy dữ liệu cho trang Product Page (chỉ lấy settings và categories để render khung sườn)
export const PRODUCT_PAGE_INITIAL_QUERY = groq`{
    "categories": *[_type == "category" && (language == $locale || !defined(language))] | order(title asc) {
        title,
        "slug": slug.current
    },
    "collections": *[_type == "collection" && (language == $locale || !defined(language))] | order(title asc) {
        title,
        "slug": slug.current
    },
    "settings": coalesce(
        *[_type == "productPage" && (language == $locale || !defined(language))][0],
        *[_type == "productPage"][0]
    ) {
        title,
        description,
        "bannerImage": bannerImage.asset->url,
        "bottomBannerImg": bottomBannerImg.asset->url
    }
}`

export const PRODUCT_PAGE_DATA_QUERY = groq`{
    "products": *[_type == "product" && ($categorySlug == null || category->slug.current == $categorySlug)] | order(_createdAt desc) {
        _id,
        name,
        "slug": slug.current,
        "category": category->title,
        "categorySlug": category->slug.current,
        "imageUrl": coalesce(coverImage.asset->url, images[0].asset->url),
          "images": images[].asset->url,
        isBestSeller,
        specs
    },

    "categories": *[_type == "category"] | order(title asc) {
        title,
        "slug": slug.current
    },

    "collections": *[_type == "collection"] | order(title asc) {
        title,
        "slug": slug.current
    },

    "settings": *[_type == "productPage"][0] {
        title,
        description,
        "bannerImage": bannerImage.asset->url
    }
}`

// 5. Lấy danh sách tất cả danh mục
export const ALL_CATEGORIES_QUERY = groq`
    *[_type == "category" && (language == $locale || !defined(language))] | order(title asc) {
        _id,
        title,
        "slug": slug.current,
        "imageUrl": image.asset->url,
        description,
        _updatedAt
    }
`

// 6. Lấy 3 bộ sưu tập mới nhất
export const NEW_COLLECTIONS_QUERY = groq`
    *[_type == "collection" && (language == $locale || !defined(language))] | order(_createdAt desc)[0..2] {
        _id,
        title,
        subtitle,
        "slug": slug.current,
        "imageUrl": image.asset->url
    }
`

// 7. Lấy sản phẩm tương tự (cùng category, trừ sản phẩm hiện tại)
export const RELATED_PRODUCTS_QUERY = groq`
    *[_type == "product" && (language == $locale || !defined(language)) && category->slug.current == $categorySlug && slug.current != $currentSlug] | order(_createdAt desc)[0..4] {
        _id,
        name,
        "slug": slug.current,
        "category": category->title,
        "categorySlug": category->slug.current,
        "imageUrl": coalesce(coverImage.asset->url, images[0].asset->url),
          "images": images[].asset->url,
        isBestSeller,
        specs,
        price,
        description_product
    }
`

// 8. Lấy dữ liệu trang chi tiết bộ sưu tập (Info + Products)
export const COLLECTION_PAGE_QUERY = groq`{
    "collection": *[_type == "collection" && (language == $locale || !defined(language)) && slug.current == $slug][0] {
        title,
        "translations": *[_type == "translation.metadata" && references(^._id)][0].translations[]{
            "locale": _key,
            "slug": value->slug.current
        },
        subtitle,
        description,
        "imageUrl": image.asset->url,
        _updatedAt
    },
    "products": *[_type == "product" && (language == $locale || !defined(language)) && collection->slug.current == $slug] | order(_createdAt desc) {
        _id,
        name,
        "slug": slug.current,
        "category": category->title,
        "categorySlug": category->slug.current,
        "imageUrl": coalesce(coverImage.asset->url, images[0].asset->url),
          "images": images[].asset->url,
        isBestSeller,
        specs,
        price,
        description_product
    }
}`

// 9. Lấy danh sách tất cả bộ sưu tập
export const ALL_COLLECTIONS_QUERY = groq`
    *[_type == "collection" && (language == $locale || !defined(language))] | order(_createdAt desc) {
        _id,
        title,
        subtitle,
        "slug": slug.current,
        "imageUrl": image.asset->url,
        description,
        _updatedAt
    }
`

// 10. Lấy danh sách tất cả bài viết
export const ALL_POSTS_QUERY = groq`
    *[_type == "post" && (language == $locale || !defined(language))] | order(isFeatured desc, _createdAt desc) {
        _id,
        title,
        description,
        "slug": slug.current,
        bannerType,
        "mainImage": mainImage.asset->url,
        "mainVideo": mainVideo.asset->url,
        _createdAt,
        isFeatured,
        tags
    }
`

// 11. Lấy chi tiết bài viết
export const POST_DETAILS_QUERY = groq`
    *[_type == "post" && (language == $locale || !defined(language)) && slug.current == $slug][0] {
        _id,
        title,
        description,
        "slug": slug.current,
        "translations": *[_type == "translation.metadata" && references(^._id)][0].translations[]{
            "locale": _key,
            "slug": value->slug.current
        },
        bannerType,
        "mainImage": mainImage.asset->url,
        "mainVideo": mainVideo.asset->url,
        _createdAt,
        _updatedAt,
        tags,
        content[]{
            ...,
            _type == 'textBlock' => {
                content
            },
            _type == 'heroImage' => {
                mediaType,
                "image": image.asset->url,
                "video": video.asset->url,
                caption,
                layout
            },
            _type == 'twoColumn' => {
                title,
                content,
                "image": image.asset->url,
                "video": video.asset->url,
                reverse
            },
            _type == 'mosaicGallery' => {
                "images": images[]{
                    "url": coalesce(asset->url, videoFile.asset->url),
                    _type,
                    caption
                },
                layoutType,
                singleLayout
            },
            _type == 'contentGallery' => {
                title,
                enableAnimation,
                content,
                reverse,
                galleryGroups[]{
                    ...,
                    _type == 'galleryFull' => {
                        ...,
                        "videoUrl": video.asset->url
                    },
                    _type == 'galleryHalf' => {
                        ...,
                        "videoUrl1": video1.asset->url,
                        "videoUrl2": video2.asset->url
                    },
                    _type == 'gallerySlider' => {
                        ...,
                        images[]{
                            ...,
                            _type == 'videoItem' => {
                                ...,
                                "videoUrl": videoFile.asset->url
                            }
                        }
                    }
                }
            },
            _type == 'quote' => {
                text,
                author,
                authorRole,
                "authorImage": authorImage.asset->url
            },
            _type == 'services' => {
                serviceName,
                description,
                pricing,
                ctaText,
                workflow[]{
                    title,
                    description,
                    duration,
                    mediaType,
                    "image": image.asset->url,
                    "video": video.asset->url,
                    reverse
                }
            },
            _type == 'formBlock' => {
                "imageUrl": image.asset->url,
                imageSize
            }
        }
    }
`

// post pagination
export const PAGINATED_POSTS_QUERY = groq`
    *[_type == "post" && (language == $locale || !defined(language))] | order(_createdAt desc) [$start..$end] {
        _id,
        title,
        description,
        "slug": slug.current,
        bannerType,
        "mainImage": mainImage.asset->url,
        "mainVideo": mainVideo.asset->url,
        _createdAt,
        isFeatured,
        tags
    }
`

export const PAGINATED_POSTS_COUNT_QUERY = groq`
    count(*[_type == "post" && (language == $locale || !defined(language))])
`

// Query Trang Chủ (Page Builder)
export const HOME_PAGE_QUERY = groq`
  *[_type == "homePage" && (language == $locale || !defined(language))][0] {
    title,
    sections[] {
      _type,
      
      _type == "homeHero" => {
        heading,
        subheading,
        buttonText,
        buttonLink,
        rightImageCaption,
        "topProducts": topProducts[]-> {
            _id,
            name,
            "slug": slug.current,
            "category": category->title,
            "categorySlug": category->slug.current,
            "imageUrl": images[0].asset->url,
            "images": images[].asset->url
        }
      },

      _type == "homeBanner" => {
        "post": selectedPost-> {
            _id,
            title,
            "slug": slug.current,
            bannerType,
            "imageUrl": mainImage.asset->url,
            "videoUrl": mainVideo.asset->url,
            description
        }
      },

      _type == "homeMagazine" => {
        title,
        layout,
        "posts": selectedPosts[]-> {
            _id,
            title,
            "slug": slug.current,
            bannerType,
            "imageUrl": mainImage.asset->url,
            "videoUrl": mainVideo.asset->url,
            description
        }
      },

      _type == "homeSplitBanner" => {
        heading,
        subheading,
        "patternUrl": patterns.asset->url,
        "products": selectedProducts[]-> {
          _id,
          name,
          "slug": slug.current,
          "category": category->title,
          "categorySlug": category->slug.current,
          "imageUrl": coalesce(coverImage.asset->url, images[0].asset->url),
          "images": images[].asset->url,
          isBestSeller,
          specs,
          price
        }
      }
    }
  }
`

// query link cho navigation
export const NAV_DROPDOWN_QUERY = groq`{
    "categories": *[_type == "category" && (language == $locale || !defined(language))] | order(_createdAt desc)[0..4] { title, "slug": slug.current, "imageUrl": image.asset->url },
    "collections": *[_type == "collection" && (language == $locale || !defined(language))] | order(_createdAt desc)[0..4] { title, "slug": slug.current, "imageUrl": image.asset->url }
}`

// query data cho Footer
export const FOOTER_QUERY = groq`
  coalesce(
    *[_type == "footerSettings" && (language == $locale || !defined(language))] | order(_updatedAt desc)[0],
    *[_type == "footerSettings"] | order(_updatedAt desc)[0]
  ) {
    "backgroundImage": backgroundImage.asset->url,
    "logo": logo.asset->url,
    companyName,
    slogan,
    phones,
    email,
    officeAddress,
    officeLink,
    factoryAddress,
    factoryLink,
    workshopAddress,
    workshopLink,
    facebook,
    instagram,
    tiktok,
    zalo,
    whatsapp,
    copyright
  }
`