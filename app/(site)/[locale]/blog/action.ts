"use server"

import { client } from "@/sanity/lib/client";
import { PAGINATED_POSTS_QUERY } from "@/sanity/lib/queries";

export async function fetchMorePosts(start: number, end: number, locale: string = "vi") {
    // Chặn client gửi khoảng quá lớn (tối đa 48 mục/lần)
    start = Math.max(0, Math.floor(Number(start)) || 0);
    end = Math.min(Math.max(start, Math.floor(Number(end)) || 0), start + 47);
    const posts = await client.fetch(PAGINATED_POSTS_QUERY, { start, end, locale });
    return posts || [];
}
