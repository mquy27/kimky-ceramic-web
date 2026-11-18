"use server"

import { client } from "@/sanity/lib/client";
import { PRODUCT_LIST_QUERY } from "@/sanity/lib/queries";
export async function fetchMoreProducts(start: number, end: number, categorySlug: string | null = null, collectionSlug: string | null = null, searchSlug: string | null = null, locale: string = "vi") {
    // Chặn client gửi khoảng quá lớn (tối đa 48 mục/lần)
    start = Math.max(0, Math.floor(Number(start)) || 0);
    end = Math.min(Math.max(start, Math.floor(Number(end)) || 0), start + 47);
    const data = await client.fetch(PRODUCT_LIST_QUERY, { start, end, categorySlug, collectionSlug, searchSlug, locale });
    return data;
}