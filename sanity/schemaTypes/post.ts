import { defineField, defineType } from "sanity";

export default defineType({
    name: 'post',
    title: 'Bài viết',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Tiêu đề bài viết',
            type: 'string',
        }),
        defineField({
            name: 'description',
            title: 'Mô tả ngắn',
            type: 'string',
        }),
        defineField({
            name: 'isFeatured',
            title: 'Bài viết nổi bật',
            description: 'Bài viết này sẽ được hiển thị đầu tiên trên trang blog',
            type: 'boolean',
            initialValue: false,
            validation: (Rule) =>
                Rule.custom(async (value, context) => {
                    if (value !== true) return true

                    const { getClient } = context
                    const client = getClient({ apiVersion: '2024-02-06' })
                    const id = context.document?._id.replace(/^drafts\./, '')

                    const params = {
                        draft: `drafts.${id}`,
                        published: id,
                    }

                    const query = `count(*[_type == "post" && isFeatured == true && !(_id in [$draft, $published])])`
                    const count = await client.fetch(query, params)

                    return count === 0
                        ? true
                        : 'Chỉ có thể có một bài viết nổi bật tại vị trí đầu tiên (pos===0). Vui lòng tắt bài viết nổi bật khác trước.'
                }),
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: { source: 'title' },
        }),
        defineField({
            name: 'mainImage',
            title: 'Ảnh đại diện',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'content',
            title: 'Nội dung bài viết',
            description: 'Tạo layout nội dung theo ý muốn',
            type: 'array',
            of: [
                { type: 'textBlock' },
                { type: 'heroImage' },
                { type: 'twoColumn' },
                { type: 'mosaicGallery' },
                { type: 'quote' },
            ],
        }),
    ],
})