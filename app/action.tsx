"use server"

import { client } from "@/sanity/lib/client";
import { PRODUCT_LIST_QUERY } from "@/sanity/lib/queries";
export async function fetchMoreProducts(start: number, end: number, categorySlug: string | null = null, collectionSlug: string | null = null, searchSlug: string | null = null, locale: string = "vi") {
    const data = await client.fetch(PRODUCT_LIST_QUERY, { start, end, categorySlug, collectionSlug, searchSlug, locale });
    return data;
}