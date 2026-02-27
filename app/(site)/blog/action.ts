"use server"

import { client } from "@/sanity/lib/client";
import { PAGINATED_POSTS_QUERY } from "@/sanity/lib/queries";

export async function fetchMorePosts(start: number, end: number) {
    const posts = await client.fetch(PAGINATED_POSTS_QUERY, { start, end });
    return posts || [];
}
