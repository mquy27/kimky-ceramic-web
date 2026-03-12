
import { MetadataRoute } from 'next'
import { sanityFetch } from "@/sanity/lib/live"
import { groq } from "next-sanity"

const BLOG_POSTS_SLUGS_QUERY = groq`
  *[_type == "post"] {
    "slug": slug.current,
    "locale": language,
    _updatedAt
  }
`

const CATEGORIES_SLUGS_QUERY = groq`
  *[_type == "category"] {
    "slug": slug.current,
    "locale": language,
    _updatedAt
  }
`

const COLLECTIONS_SLUGS_QUERY = groq`
  *[_type == "collection"] {
    "slug": slug.current,
    "locale": language,
    _updatedAt
  }
`

const PRODUCTS_SLUGS_QUERY = groq`
  *[_type == "product"] {
    "slug": slug.current,
    "categorySlug": category->slug.current,
    "locale": language,
    _updatedAt
  }
`

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://kimkyceramic.com'
    const locales = ['vi', 'en']

    // Static pages
    const staticPages = [
        '',
        '/blog',
        '/product',
        '/categories',
        '/collections',
        '/about-us',
        '/lien-he',
    ]

    const staticEntries: MetadataRoute.Sitemap = []

    locales.forEach((locale) => {
        staticPages.forEach((page) => {
            staticEntries.push({
                url: `${baseUrl}/${locale}${page}`,
                lastModified: new Date(),
                changeFrequency: 'weekly',
                priority: page === '' ? 1 : 0.8,
            })
        })
    })

    // Dynamic content
    try {
        const [{ data: posts }, { data: categories }, { data: collections }, { data: products }] = await Promise.all([
            sanityFetch({ query: BLOG_POSTS_SLUGS_QUERY }),
            sanityFetch({ query: CATEGORIES_SLUGS_QUERY }),
            sanityFetch({ query: COLLECTIONS_SLUGS_QUERY }),
            sanityFetch({ query: PRODUCTS_SLUGS_QUERY })
        ])

        const blogEntries: MetadataRoute.Sitemap = posts.map((post: any) => ({
            url: `${baseUrl}/${post.locale || 'vi'}/blog/${post.slug}`,
            lastModified: post._updatedAt ? new Date(post._updatedAt) : new Date(),
            changeFrequency: 'monthly',
            priority: 0.6,
        }))

        const categoryEntries: MetadataRoute.Sitemap = categories.map((cat: any) => ({
            url: `${baseUrl}/${cat.locale || 'vi'}/product/${cat.slug}`,
            lastModified: cat._updatedAt ? new Date(cat._updatedAt) : new Date(),
            changeFrequency: 'weekly',
            priority: 0.7,
        }))

        const collectionEntries: MetadataRoute.Sitemap = collections.map((col: any) => ({
            url: `${baseUrl}/${col.locale || 'vi'}/collection/${col.slug}`,
            lastModified: col._updatedAt ? new Date(col._updatedAt) : new Date(),
            changeFrequency: 'monthly',
            priority: 0.7,
        }))

        const productEntries: MetadataRoute.Sitemap = products.map((prod: any) => ({
            url: `${baseUrl}/${prod.locale || 'vi'}/product/${prod.categorySlug || 'san-pham'}/${prod.slug}`,
            lastModified: prod._updatedAt ? new Date(prod._updatedAt) : new Date(),
            changeFrequency: 'weekly',
            priority: 0.8, // Products are high priority
        }))

        return [...staticEntries, ...blogEntries, ...categoryEntries, ...collectionEntries, ...productEntries]
    } catch (error) {
        console.error('Error fetching data for sitemap:', error)
        return staticEntries
    }
}
