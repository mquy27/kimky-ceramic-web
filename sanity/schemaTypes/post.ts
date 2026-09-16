import { defineField, defineType } from "sanity";

export default defineType({
    name: 'post',
    title: 'Bài viết',
    type: 'document',
    fields: [
        defineField({
            name: 'language',
            type: 'string',
            readOnly: true,
            hidden: true,
        }),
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
            options: {
                source: 'title',
                isUnique: async (slug, context) => {
                    const { document, getClient } = context;
                    const client = getClient({ apiVersion: '2023-01-01' });
                    const id = document?._id.replace(/^drafts\./, '');
                    const type = document?._type;
                    const language = document?.language;

                    const query = language
                        ? `count(*[_type == $type && slug.current == $slug && language == $language && !(_id in [$id, "drafts." + $id])])`
                        : `count(*[_type == $type && slug.current == $slug && !(_id in [$id, "drafts." + $id])])`;
                        
                    const params: any = { type, slug, id };
                    if (language) {
                        params.language = language;
                    }
                    
                    const count = await client.fetch(query, params);
                    return count === 0;
                }
            },
        }),
        defineField({
            name: 'bannerType',
            title: 'Loại Banner (Hình ảnh / Video)',
            type: 'string',
            options: {
                list: [
                    { title: 'Hình ảnh', value: 'image' },
                    { title: 'Video', value: 'video' }
                ],
                layout: 'radio'
            },
            initialValue: 'image',
        }),
        defineField({
            name: 'mainImage',
            title: 'Ảnh đại diện',
            description: 'Nếu chọn Banner là Video, ảnh này đóng vai trò làm Poster (ảnh hiển thị mồi trong lúc chờ load video).',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'mainVideo',
            title: 'Video đại diện (Banner)',
            type: 'file',
            options: {
                accept: 'video/*'
            },
            hidden: ({ document }) => document?.bannerType !== 'video'
        }),
        defineField({
            name: 'tags',
            title: 'Hashtags',
            description: 'Nhấn "Add string" (Thêm chuỗi) để điền từng tag phân loại nội dung (ví dụ: "Gốm thủ công", "Trang trí").',
            type: 'array',
            of: [{ type: 'string' }],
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
                { type: 'services' },
                { type: 'faqBlock' },
                { type: 'tableBlock' },
                { type: 'contentGallery' },
                { type: 'formBlock' },
            ],
        }),
    ],
})