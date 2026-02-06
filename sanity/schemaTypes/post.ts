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